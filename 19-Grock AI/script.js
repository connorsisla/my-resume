document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.page').forEach(section => section.classList.remove('active'));

    item.classList.add('active');
    const target = item.getAttribute('data-section');
    document.getElementById(target).classList.add('active');
  });
});