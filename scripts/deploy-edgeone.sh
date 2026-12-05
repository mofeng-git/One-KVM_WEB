#!/usr/bin/env bash
#
# 一键构建 VitePress 文档并发布到 EdgeOne Makers（原 EdgeOne Pages）。
#
# 用法：
#   ./scripts/deploy-edgeone.sh                 # 构建并发布到生产环境
#   ./scripts/deploy-edgeone.sh --preview       # 发布到预览环境
#   ./scripts/deploy-edgeone.sh --skip-build    # 跳过构建，直接上传构建产物
#   ./scripts/deploy-edgeone.sh --install-deps  # 使用 npm ci 安装或同步依赖
#
# 配置（环境变量或仓库根目录的 .env.edgeone）：
#   EDGEONE_PROJECT_NAME  必填，EdgeOne Makers 项目名
#   EDGEONE_API_TOKEN     必填，控制台创建的 API Token
#   EDGEONE_DEPLOY_ENV    可选，production（默认）/ preview
#   EDGEONE_AREA          可选，global / overseas，留空使用 CLI 默认值
#   EDGEONE_SITE_DIR      可选，构建输出目录，默认 docs/.vitepress/dist
#
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

# 读取本地配置（不要提交到 Git）
ENV_FILE="${EDGEONE_ENV_FILE:-$ROOT_DIR/.env.edgeone}"
if [[ -f "$ENV_FILE" ]]; then
  set -a
  # shellcheck disable=SC1090
  source "$ENV_FILE"
  set +a
fi

PROJECT_NAME="${EDGEONE_PROJECT_NAME:-}"
API_TOKEN="${EDGEONE_API_TOKEN:-}"
DEPLOY_ENV="${EDGEONE_DEPLOY_ENV:-production}"
AREA="${EDGEONE_AREA:-}"
SITE_DIR="${EDGEONE_SITE_DIR:-docs/.vitepress/dist}"

SKIP_BUILD=0
INSTALL_DEPS=0

usage() {
  awk 'NR==1 {next} /^#/ {sub(/^# ?/, ""); print; next} {exit}' "$0"
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --skip-build) SKIP_BUILD=1 ;;
    --preview) DEPLOY_ENV="preview" ;;
    --install-deps) INSTALL_DEPS=1 ;;
    --project) PROJECT_NAME="${2:?--project 需要参数}"; shift ;;
    --token) API_TOKEN="${2:?--token 需要参数}"; shift ;;
    --site-dir) SITE_DIR="${2:?--site-dir 需要参数}"; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "未知参数：$1" >&2; usage >&2; exit 2 ;;
  esac
  shift
done

die() { echo "错误：$*" >&2; exit 1; }

[[ -n "$PROJECT_NAME" ]] || die "未设置 EDGEONE_PROJECT_NAME（可写入 .env.edgeone）"
[[ -n "$API_TOKEN" ]] || die "未设置 EDGEONE_API_TOKEN（控制台 → API Token 创建）"
[[ "$DEPLOY_ENV" == "production" || "$DEPLOY_ENV" == "preview" ]] || die "EDGEONE_DEPLOY_ENV 只能是 production 或 preview"

command -v npm >/dev/null 2>&1 || die "未找到 npm，请先安装 Node.js"

# 1. 准备构建环境
if [[ "$INSTALL_DEPS" == "1" ]]; then
  echo "==> 安装 Node.js 依赖"
  npm ci
fi

# 2. 构建静态站点
if [[ "$SKIP_BUILD" == "0" ]]; then
  if [[ ! -d "$ROOT_DIR/node_modules" ]]; then
    echo "==> 未找到 node_modules，执行 npm ci"
    npm ci
  fi

  echo "==> 构建文档到 $SITE_DIR/"
  npm run build
fi

[[ -f "$SITE_DIR/index.html" ]] || die "$SITE_DIR/index.html 不存在，构建可能失败"

# 3. 上传部署
if command -v edgeone >/dev/null 2>&1; then
  CLI=(edgeone)
else
  CLI=(npx --yes edgeone@latest)
fi

DEPLOY_ARGS=(makers deploy "$SITE_DIR" -n "$PROJECT_NAME" -t "$API_TOKEN" -e "$DEPLOY_ENV")
if [[ -n "$AREA" ]]; then
  DEPLOY_ARGS+=(-a "$AREA")
fi

echo "==> 发布到 EdgeOne Makers"
echo "    项目：$PROJECT_NAME"
echo "    环境：$DEPLOY_ENV"
echo "    目录：$SITE_DIR"
echo "    （已有项目必须是“直接上传”类型）"

"${CLI[@]}" "${DEPLOY_ARGS[@]}"
