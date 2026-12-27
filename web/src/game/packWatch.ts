import { isNativeShell, onNativeEvent } from '../bridge/native';

/**
 * 原生壳「新包装好当次生效」（全系标准第 4 节，听到 D-324 同款）。
 * 壳装好热更包后读文件立刻走新包，但只在切后台时才整页刷新；这里在前台定时读本地
 * pack-manifest.json（本机文件，不耗流量），bundleId 变了就通知 GameContext 重读书架和关卡内容。
 * 正在闯关（/game）时先不换，等离开那一页的下一轮再换。
 * 目录没变什么都不发生，零打扰；网页端由 silent-update 负责，这里不跑。
 */
export const CONTENT_UPDATE_EVENT = 'unlearn:content-update';

let installed = false;
let bootBundle: string | null = null;
let probing = false;

async function probe(): Promise<void> {
  if (probing) return;
  probing = true;
  try {
    const res = await fetch('/pack-manifest.json', { cache: 'no-store' });
    if (!res.ok) return;
    const id = ((await res.json()) as { bundleId?: string }).bundleId ?? null;
    if (!id) return;
    if (bootBundle === null) {
      bootBundle = id;
    } else if (id !== bootBundle) {
      if (window.location.pathname.startsWith('/game')) return;
      bootBundle = id;
      window.dispatchEvent(new Event(CONTENT_UPDATE_EVENT));
    }
  } catch {
    // 读不到就等下一轮
  } finally {
    probing = false;
  }
}

export function installPackWatch(): () => void {
  if (installed || typeof window === 'undefined' || !isNativeShell()) return () => {};
  installed = true;
  void probe();
  // 回前台后壳会去检查并下载新包，下载要几秒到几十秒，所以前台每 20 秒看一次本地清单。
  const timer = setInterval(() => {
    if (!document.hidden) void probe();
  }, 20_000);
  const off = onNativeEvent('app.lifecycle', (ev) => {
    if (ev.state === 'foreground') void probe();
  });
  return () => {
    clearInterval(timer);
    off();
    installed = false;
  };
}
