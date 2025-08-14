import { componentInstall } from "../../utils";
// 导入组件
import Button from "./src/index.vue";
// 提供按需加载的方式
export const WButton = componentInstall(Button);
// 提供全局加载的方式
export default WButton;
