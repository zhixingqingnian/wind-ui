# Button 按钮

常用的操作按钮

## 基础用法

使用`type`、`round`来定义按钮的样式

<script setup>
    import {WButton} from '@wind-ui/components'
    import "@wind-ui/theme/src/button.scss";
</script>

<div>
  <w-button>Default</w-button>
  <w-button type="primary">Primary</w-button>
  <w-button type="success">Success</w-button>
  <w-button type="info">Info</w-button>
  <w-button type="warning">Warning</w-button>
  <w-button type="danger">Danger</w-button>
</div>
<div>
  <w-button round>Default</w-button>
  <w-button type="primary" round>Primary</w-button>
  <w-button type="success" round>Success</w-button>
  <w-button type="info" round>Info</w-button>
  <w-button type="warning" round>Warning</w-button>
  <w-button type="danger" round>Danger</w-button>
</div>

```vue
<template>
  <div>
    <w-button>Default</w-button>
    <w-button type="primary">Primary</w-button>
    <w-button type="success">Success</w-button>
    <w-button type="info">Info</w-button>
    <w-button type="warning">Warning</w-button>
    <w-button type="danger">Danger</w-button>
  </div>
  <div>
    <w-button round>Default</w-button>
    <w-button type="primary" round>Primary</w-button>
    <w-button type="success" round>Success</w-button>
    <w-button type="info" round>Info</w-button>
    <w-button type="warning" round>Warning</w-button>
    <w-button type="danger" round>Danger</w-button>
  </div>
</template>
```

## 禁用状态

你可以使用`disabled`属性来定义按钮是否被禁用。

使用`disabled`属性来控制按钮是否为禁用状态。 该属性接受一个 Boolean 类型的值。

<w-button disabled>Default</w-button>
<w-button type="primary" disabled>Primary</w-button>
<w-button type="success" disabled>Success</w-button>
<w-button type="info" disabled>Info</w-button>
<w-button type="warning" disabled>Warning</w-button>
<w-button type="danger" disabled>Danger</w-button>

```vue
<template>
  <w-button disabled>Default</w-button>
  <w-button type="primary" disabled>Primary</w-button>
  <w-button type="success" disabled>Success</w-button>
  <w-button type="info" disabled>Info</w-button>
  <w-button type="warning" disabled>Warning</w-button>
  <w-button type="danger" disabled>Danger</w-button>
</template>
```

## Button API

### Button Attributes

| 属性名   |        说明        |  默认值 |
| -------- | :----------------: | ------: |
| type     |      按钮类型      | default |
| disabled | 按钮是否为禁用状态 |   false |
| round    |   是否为圆角按钮   |   false |

### Button Events

| 事件名 |     说明     |
| ------ | :----------: |
| click  | 点击按钮触发 |

### Button Slots

| 插槽名  |      说明      |
| ------- | :------------: |
| default | 自定义默认内容 |
