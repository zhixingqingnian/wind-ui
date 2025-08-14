<template>
  <div
    :class="[
      ns.blockName(),
      ns.modifierName(type),
      ns.modifierName('size', size),
      ns.isName('round', round),
      ns.isName('disabled', disabled),
      ns.isName('loading', loading),
    ]"
    @click="wButton.onClick"
  >
    <span :class="[ns.elementName('icon')]"></span>
    <span :class="[ns.elementName('text')]"><slot /></span>
  </div>
</template>
<script>
export default { name: "w-button" };
</script>
<script setup>
import { defineProps } from "vue";
import { useNamespace } from "../../../hooks/use-namespace";
const ns = useNamespace("button");
const props = defineProps({
  type: { type: String, default: "default" },
  size: { type: String, default: "medium" },
  disabled: Boolean,
  loading: Boolean,
  round: Boolean,
});
const emit = defineEmits(["click"]);
// 按钮触发事件
const wButton = {
  // 点击事件
  onClick: (e) => {
    if (props.disabled) return;
    emit("click", e);
  },
};
</script>
