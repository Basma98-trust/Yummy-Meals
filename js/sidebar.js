// sidebar.js
export class Sidebar {
  constructor(burgerIcon, navTab, navHeader, links) {
    this.burgerIcon = burgerIcon;
    this.navTab = navTab;
    this.navHeader = navHeader;
    this.links = links;
    this.init();
  }

  init() {
    this.burgerIcon.addEventListener("click", () => this.toggle());
  }

  toggle() {
    const isOpen = this.navTab.classList.contains("active");
    if (!isOpen) this.open();
    else this.close();
  }

  open() {
    this.navTab.classList.add("active");
    this.navHeader.classList.add("shifted");
    this.burgerIcon.classList.replace("fa-align-justify", "fa-xmark");
    this.links.forEach((link, i) =>
      setTimeout(() => link.classList.add("show"), i * 100)
    );
  }

  close() {
    this.navTab.classList.remove("active");
    this.navHeader.classList.remove("shifted");
    this.burgerIcon.classList.replace("fa-xmark", "fa-align-justify");
    this.links.forEach((link) => link.classList.remove("show"));
  }
}
