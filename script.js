document.querySelectorAll(".project").forEach((project) => {
  const btnMore = project.querySelector(".btn-more");
  const btnBack = project.querySelector(".btn-back");
  const details = project.querySelector(".project-details");

  if (!btnMore || !btnBack || !details) return;

  btnMore.addEventListener("click", () => {
    details.classList.add("active");
  });

  btnBack.addEventListener("click", () => {
    details.classList.remove("active");
  });
});
