document.querySelectorAll('.menu_main').forEach(menu => {
  menu.querySelectorAll('.menu__link').forEach(link => {
    link.onclick = function () {
      const menuItem = link.closest('.menu__item');
      const submenu = menuItem.querySelector(':scope > .menu_sub');

      if (!submenu) {
        return true;
      }

      const wasOpen = submenu.classList.contains('menu_active');

      menu.querySelectorAll('.menu_sub').forEach(otherMenu => {
        otherMenu.classList.remove('menu_active');
      });

      if (!wasOpen) {
        submenu.classList.add('menu_active');
      }

      return false;
    };
  });
});
