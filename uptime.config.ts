// UptimeFlare 配置 - 按 obito 的监控清单写，全部用占位符，手动改真实值
// 来源：上游简化版 uptime.config.ts，通知已改成 Bark，不用 Telegram
// 部署：把这个文件放到你自己的 UptimeFlare 仓库根目录，覆盖原有的 uptime.config.ts，push 后 GitHub Actions 自动部署

// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  // 状态页标题
  title: "My Status Page",
  // 状态页右上角的链接，不需要就留空数组
  links: [],
}

const workerConfig: WorkerConfig = {
  // 状态页不想公开就加这个，不加就是公开页
  // 格式：'用户名:密码'，改成你自己的
//  passwordProtection: 'hatbox:dmWuRC8C0dRfa&yYFXn5',

  // Define all your monitors here
  monitors: [
    {
      // `id` 唯一，改了 id 历史就断了，定好别乱改
      id: 'vps-144',
      name: '144 VPS',
      // TCP 监控只测端口通不通，不测服务本身
      method: 'GET',
      // 改成真实 IP：144.34.224.<后缀>
      target: 'https://999895.xyz',
      checkProxy: 'worker://apac',
      expectedCodes: [200],
      timeout: 5000,
    },
    {
      id: 'vps-104',
      name: '104 VPS',
      method: 'GET',
      // 改成真实 IP：104.225.144.<后缀>
      target: 'http://edeimo18.duckdns.org',
      checkProxy: 'worker://apac',
      expectedCodes: [200, 304, 403],
      timeout: 5000,
    },
    
    {
      id: 'nodewarden',
      name: 'NodeWarden',
      method: 'GET',
      // 改成你的 NodeWarden 自定义域名
      target: 'https://node.999895.xyz',
      expectedCodes: [200],
      timeout: 10000,
    },
  ],

  // [Optional] Notification settings
  notification: {
    // Bark 通知，不用 Telegram
    // Bark API：POST https://api.day.app/<key>，JSON body 里 body/title/group 等字段
    // 自建 bark-server 就把 api.day.app 换成你自己的地址，key 照样拼在 URL 里
    // webhook 可以是单个对象，也可以是数组（多个 Bark key 就写成 [ {...}, {...} ]）
    webhook: {
      // [Required] <你的 Bark key> 改成 Bark App 里那个 22 位 key，别泄露
      url: 'https://bark.oobito.dpdns.org/HRz9XLUtyrLmd2/WwwSPRFqs8CuAeY6GwowZp/',
      // [Optional] json 模式默认 POST，不写 method 也行，这里显式写出来
      method: 'POST',
      // [Required] 'json'：POST JSON body，Bark 会按 JSON 解析
      payloadType: 'json',
      // [Required] $MSG 会被替换成通知正文，例如 "🔴 144 VPS is currently down..."
      // title 是固定标题，body 是正文；group 用来在 Bark 里分组，不想要就删掉
      // level：critical 会在静音下也响，active 是默认，timeSensitive 可在专注模式显示，passive 只进通知列表
      payload: {
        title: 'UptimeFlare',
        body: '$MSG',
        group: 'UptimeFlare',
       // level: 'critical',
        level: 'action'
      },
      // [Optional] 调用 webhook 的超时，毫秒，默认 5000
      timeout: 10000,
    },

    // [Optional] 通知里的时区，默认 "Etc/GMT"
    timeZone: 'Asia/Shanghai',
    // [Optional] 宽限期（分钟）：连续挂 N 分钟才发通知，不写就是一挂就发
    gracePeriod: 5,
  },
}

// 计划维护，没有就留空数组（必须保留这一行，否则部署可能失败）
const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
