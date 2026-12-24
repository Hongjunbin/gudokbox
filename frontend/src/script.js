const toast = document.querySelector('.toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// 메뉴 선택 상태를 바꾸고 현재 선택한 화면을 안내합니다.
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    document.querySelectorAll('.nav-link').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    showToast(`${link.dataset.page} 메뉴는 화면 구성 예시입니다.`);
  });
});

document.querySelectorAll('.more-link, .calendar-btn').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showToast('해당 페이지는 다음 개발 단계에서 연결할 수 있어요.');
  });
});

document.querySelector('.upgrade-btn').addEventListener('click', () => {
  showToast('프리미엄 요금제 안내를 준비 중입니다.');
});

document.querySelector('.notification').addEventListener('click', () => {
  showToast('새로운 알림이 없습니다.');
});

document.querySelector('.profile-button').addEventListener('click', () => {
  showToast('프로필 메뉴를 선택했어요.');
});
