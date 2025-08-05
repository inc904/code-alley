// 实现元素平滑上升出现在课件区域
const DISTANCE = 100;
const DURATION = 500;
const map = new WeakMap();
const ob = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    // console.log("entry", entry);
    if (entry.isIntersecting) {
      const animation = map.get(entry.target);
      console.log(entry, animation);
      animation && animation.play();
      ob.unobserve(entry.target);
    }
  }
});
function iusBelowViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top > window.innerHeight + DISTANCE;
}
export default {
  mounted(el, binding) {
    if (!iusBelowViewport(el)) return;
    const animation = el.animate(
      [
        { transform: `translateY(${DISTANCE}px)`, opacity: 0.5 },
        { transform: "translateY(0)", opacity: 1 },
      ],
      {
        duration: DURATION,
        ease: "ease-out",
        fill: "forwards",
      }
    );
    animation.pause();
    map.set(el, animation);
    ob.observe(el);
  },
  unmounted() {
    ob.unobserve(el);
  },
};

//  onMounted() {
//     const slideIn = document.querySelectorAll(".slide-in");
//     const slideInOptions = {
//       root: null,
//       threshold: 0.5,
//       rootMargin: "0px 0px -100px 0px",
//     };
//     const slideInObserver = new IntersectionObserver(function (
//       entries,
//       observer
//     ) {
//       entries.forEach((entry) => {
//         if (!entry.isIntersecting) return;
//       });
//     });
//   }
