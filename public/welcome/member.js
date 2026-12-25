// The app leaves this cookie for people who are signed in. It holds nothing about
// them. Runs before the page is drawn, so the buttons never swap while someone looks.
if (/(^|; )pickleballers_member=1(;|$)/.test(document.cookie)) document.documentElement.classList.add("member");
