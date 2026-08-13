const checks = [...document.querySelectorAll('.checklist input')];
const bar = document.querySelector('#progress-bar');
const progressText = document.querySelector('#progress-text');
function updateProgress(){const done=checks.filter(c=>c.checked).length;bar.style.width=`${done*25}%`;progressText.textContent=`${done} из 4 шагов`}
checks.forEach(c=>c.addEventListener('change',updateProgress));

document.querySelector('#report-form').addEventListener('submit',(event)=>{
  event.preventDefault();
  const recipient=document.querySelector('#recipient').value.trim()||'Указать официальный орган';
  const facts=document.querySelector('#facts').value.trim()||'Добавить проверяемые факты: дату, номер документа, ссылку и описание наблюдаемого события.';
  const attachments=document.querySelector('#attachments').value.trim()||'Перечислить приложения без персональных данных';
  const draft=`Кому: ${recipient}\n\nЗаявитель: [ФИО и адрес для официального ответа]\n\nСуть обращения:\n${facts}\n\nПриложения:\n${attachments}\n\nПрошу зарегистрировать обращение и сообщить номер регистрации.\n\nДата: [дата]    Подпись: [подпись]`;
  const output=document.querySelector('#draft');output.hidden=false;output.textContent=draft;output.scrollIntoView({behavior:'smooth',block:'center'});
});
