var frist = document.getElementsByClassName("frist")[0];
var second = document.getElementsByClassName("second")[0];
var third = document.getElementsByClassName("third")[0];
var four = document.getElementsByClassName("four")[0];

window.onscroll = function () {
  if (scrollY > 1900) {
    frist.classList.add("animate__fadeInUpBig");
    second.classList.add("animate__fadeInUpBig");
    second.classList.add("timeTwo");
    third.classList.add("animate__fadeInUpBig");
    third.classList.add("timeThree");
    four.classList.add("animate__fadeInUpBig");
    four.classList.add("timeFrou");

    setTimeout(() => {
      frist.classList.remove("d-none");
      second.classList.remove("d-none");
      third.classList.remove("d-none");
      four.classList.remove("d-none");
    }, 100);
  }
};
