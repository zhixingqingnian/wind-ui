// 按需加载
export * from "./components/index";
// 全局注册
import components from "./storehouse.js";
// 全局加载
const install = function (app) {
  // 判断是否加载
  if (install.installed) return;
  // 批量加载组件
  components.forEach((comp) => app.use(comp));
};
export default install;
