const nilaiUserName = document.getElementById("nilaiUserName");

const activeUser = localStorage.getItem("activeUserName");

if (nilaiUserName)
  nilaiUserName.textContent = activeUser ? activeUser : "Belum login";

[
  ["nilaiPengenalan", "statusPengenalan", "nilai_pengenalan_informatika"],
  ["nilaiAlgoritma", "statusAlgoritma", "nilai_algoritma"],
  ["nilaiHtml", "statusHtml", "nilai_html"],
  ["nilaiCss", "statusCss", "nilai_css"],
  ["nilaiJavascript", "statusJavascript", "nilai_javascript"],
  ["nilaiBasisData", "statusBasisData", "nilai_basis_data"]
].forEach(([nilaiId, statusId, key]) => {

  const nilaiEl = document.getElementById(nilaiId);
  const statusEl = document.getElementById(statusId);

  const val = localStorage.getItem(key);

  if (nilaiEl)
    nilaiEl.textContent = val ? `${val} / 100` : "Belum dikerjakan";

  if (statusEl) {

    if (!val)
      statusEl.textContent = "Belum mulai";

    else if (Number(val) >= 80)
      statusEl.textContent = "LULUS";

    else if (Number(val) >= 60)
      statusEl.textContent = "CUKUP";

    else
      statusEl.textContent = "BELUM LULUS";

  }

});