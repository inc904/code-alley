<template>
  <div class="container">
    <h2 v-highlight>实现元素平滑上升</h2>
    <div
      v-for="n in 10"
      class="item"
      :style="{ backgroundColor: getRandomColor() }"
      v-slide-in="{ delay: n * 100 }"
    >
      {{ n }}
    </div>
  </div>
</template>

<script setup>
const getRandomColor = () => {
  return (
    "#" +
    Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0")
  );
};
</script>

<style lang="scss" scoped>
.container {
  width: 65%;
  margin: 0 auto;
  .item {
    width: 100%;
    aspect-ratio: 16/9;
    border-radius: 1rem;
    margin: 5vw 0;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);

    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 10vw;
    color: #fff;
  }
}
</style>
