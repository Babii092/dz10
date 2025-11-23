export class Modal {

    constructor() {
        this.el = document.getElementById("modal");

        this.btnClose = document.getElementById("btnClose");
        this.btnCancel = document.getElementById("btnCancel");

        this.close = this.close.bind(this);

        this.btnClose.addEventListener("click", this.close);
        this.btnCancel.addEventListener("click", this.close);
    }

    open() {
        this.el.classList.add("open");
    }

    close() {
        this.el.classList.remove("open");
    }
}
