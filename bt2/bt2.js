btn.onclick = () => {
  let color = inp.value;

  if (color) {
    document.body.style.backgroundColor = color;
  } else {
    alert("Vui lòng nhập tên màu hoặc mã màu!");
  };
};