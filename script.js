var currentTopicIndex = 0;
var currentTaskIndex = 0;
var currentAttempt = 0;
var totalTasks = 18;
var completedTasks = 0;

// МАССИВ ВСЕХ 6 ТЕМ И 18 ЗАДАНИЙ
var topicsData = [
  {
    title: "Тема 1. HTML: структура документа",
    desc: "Скелет страницы, теги head и body",
    tasks: [
      { type: "B", question: "Какой тег задаёт заголовок вкладки браузера?", options: ["<h1>", "<title>", "<head>", "<header>"], answer: 1 },
      { type: "C", question: "Напишите базовый скелет: <!DOCTYPE html>, <html>, <head> с <title>Моя страница</title>, <body> с текстом 'Привет!'", check: function(code) { var err=[]; var l=code.toLowerCase(); if(l.indexOf("<!doctype html>")===-1)err.push("Добавьте <!DOCTYPE html>"); if(l.indexOf("<html>")===-1)err.push("Добавьте <html>"); if(l.indexOf("<head>")===-1)err.push("Добавьте <head>"); if(l.indexOf("<title>")===-1)err.push("Добавьте <title>"); if(l.indexOf("привет")===-1)err.push("Добавьте текст 'Привет!'"); return err; } },
      { type: "D", question: "Кликните на строку, где допущена ошибка в закрывающем теге:", lines: ["<html>", "  <head>", "    <title>Тест</title>", "  </head>", "  <body>", "    <p>Текст</p>", "  </body>", "</html"], errorLine: 7 }
    ]
  },
  {
    title: "Тема 2. HTML: текст и заголовки",
    desc: "Теги h1-h3, p, strong, em, br",
    tasks: [
      { type: "B", question: "Какой тег делает текст жирным?", options: ["<em>", "<strong>", "<i>", "<b>"], answer: 1 },
      { type: "C", question: "Напишите заголовок <h1>Мой сайт</h1> и абзац <p>Это <strong>важный</strong> текст.</p>", check: function(code) { var err=[]; var l=code.toLowerCase(); if(l.indexOf("<h1>")===-1)err.push("Добавьте <h1>"); if(l.indexOf("<p>")===-1)err.push("Добавьте <p>"); if(l.indexOf("<strong>")===-1)err.push("Сделайте слово важным через <strong>"); return err; } },
      { type: "D", question: "Где ошибка в структуре заголовка?", lines: ["<h1>Заголовок<h1>", "<p>Текст</p>"], errorLine: 0 }
    ]
  },
  {
    title: "Тема 3. HTML: списки и ссылки",
    desc: "ul, ol, li, a href",
    tasks: [
      { type: "B", question: "Какой тег создаёт НУМЕРОВАННЫЙ список?", options: ["<ul>", "<ol>", "<li>", "<list>"], answer: 1 },
      { type: "C", question: "Создайте маркированный список <ul> с элементами <li>Яблоко</li> и <li>Груша</li>", check: function(code) { var err=[]; var l=code.toLowerCase(); if(l.indexOf("<ul>")===-1)err.push("Нужен <ul>"); if(l.indexOf("<li>")===-1)err.push("Нужны элементы <li>"); if(l.indexOf("яблоко")===-1)err.push("Добавьте 'Яблоко'"); return err; } },
      { type: "D", question: "Найдите ошибку в ссылке:", lines: ["<a href='https://example.com'>Ссылка</a>", "<a>Без ссылки</a>"], errorLine: 1 }
    ]
  },
  {
    title: "Тема 4. HTML: картинки и атрибуты",
    desc: "img src, alt, width",
    tasks: [
      { type: "B", question: "Зачем нужен атрибут alt у картинки?", options: ["Для красоты", "Для ширины", "Текст, если картинка не загрузилась", "Для клика"], answer: 2 },
      { type: "C", question: "Вставьте картинку: <img src='pic.jpg' alt='Мое фото'>", check: function(code) { var err=[]; var l=code.toLowerCase(); if(l.indexOf("<img")===-1)err.push("Нужен тег <img>"); if(l.indexOf("src=")===-1)err.push("Добавьте src"); if(l.indexOf("alt=")===-1)err.push("Добавьте alt"); return err; } },
      { type: "D", question: "Где ошибка в теге картинки?", lines: ["<img src='cat.jpg' alt='Кот'>", "<img source='dog.jpg'>"], errorLine: 1 }
    ]
  },
  {
    title: "Тема 5. CSS: цвет, шрифт, размер",
    desc: "color, background-color, font-size",
    tasks: [
      { type: "B", question: "Какой селектор выбирает все абзацы?", options: ["#p", ".p", "p", "*p"], answer: 2 },
      { type: "C", question: "Сделайте так, чтобы текст в <p> был красным. Используйте style='color: red;'", check: function(code) { var err=[]; var l=code.toLowerCase(); if(l.indexOf("<p")===-1)err.push("Нужен тег <p>"); if(l.indexOf("color:")===-1)err.push("Добавьте color:"); if(l.indexOf("red")===-1)err.push("Используйте red"); return err; } },
      { type: "D", question: "Где ошибка в CSS-стиле?", lines: ["<p style='color: blue;'>Текст</p>", "<p style='color blue'>Текст</p>"], errorLine: 1 }
    ]
  },
  {
    title: "Тема 6. CSS: блоки, отступы, рамки",
    desc: "margin, padding, border, width",
    tasks: [
      { type: "B", question: "Чем отличается padding от margin?", options: ["Ничем", "padding — снаружи, margin — внутри", "padding — внутри, margin — снаружи", "Это цвета"], answer: 2 },
      { type: "C", question: "Создайте <div> с рамкой 2px solid black и отступом внутри 10px.", check: function(code) { var err=[]; var l=code.toLowerCase(); if(l.indexOf("<div")===-1)err.push("Нужен <div>"); if(l.indexOf("border:")===-1)err.push("Добавьте border"); if(l.indexOf("padding:")===-1)err.push("Добавьте padding"); return err; } },
      { type: "D", question: "Где ошибка в отступах?", lines: ["<div style='padding: 10px;'>Блок</div>", "<div style='margin 20px;'>Блок</div>"], errorLine: 1 }
    ]
  }
];

function showScreen(screenId) {
  var screens = document.querySelectorAll('.screen');
  for (var i = 0; i < screens.length; i++) {
    screens[i].classList.remove('active');
  }
  document.getElementById(screenId).classList.add('active');
}

function renderTopics() {
  var list = document.getElementById('topics-list');
  list.innerHTML = '';
  
  for (var i = 0; i < topicsData.length; i++) {
    var card = document.createElement('div');
    card.className = 'topic-card';
    card.innerHTML = '<h3>' + topicsData[i].title + '</h3><p>' + topicsData[i].desc + '</p>';
    
    card.onclick = (function(index) {
      return function() { startTopic(index); };
    })(i);
    list.appendChild(card);
  }
}

function startTopic(index) {
  currentTopicIndex = index;
  currentTaskIndex = 0;
  showScreen('screen-task');
  loadTask();
}

function loadTask() {
  var topic = topicsData[currentTopicIndex];
  if (!topic || currentTaskIndex >= topic.tasks.length) {
    if (currentTopicIndex < topicsData.length - 1) {
      currentTopicIndex++;
      currentTaskIndex = 0;
      loadTask();
    } else {
      showScreen('screen-finish');
    }
    return;
  }
  
  var task = topic.tasks[currentTaskIndex];
  currentAttempt = 0;
  
  document.getElementById('task-title').innerText = topic.title;
  document.getElementById('task-desc').innerText = "Задание " + (currentTaskIndex + 1) + " из " + topic.tasks.length;
  document.getElementById('task-question').innerText = task.question;
  document.getElementById('task-hint-area').innerHTML = '';
  
  var resultEl = document.getElementById('task-result');
  resultEl.className = 'result-msg';
  resultEl.innerHTML = '';
  
  var workspace = document.getElementById('task-workspace');
  workspace.innerHTML = '';
  
  if (task.type === "C") {
    var textarea = document.createElement('textarea');
    textarea.id = 'code-input';
    textarea.placeholder = "Напишите код здесь...";
    workspace.appendChild(textarea);
    
    var iframe = document.createElement('iframe');
    iframe.id = 'preview-frame';
    iframe.setAttribute('sandbox', 'allow-same-origin');
    workspace.appendChild(iframe);
  } 
  else if (task.type === "B") {
    var hidden = document.createElement('input');
    hidden.type = 'hidden';
    hidden.id = 'code-input';
    workspace.appendChild(hidden);
    
    for (var i = 0; i < task.options.length; i++) {
      var btn = document.createElement('button');
      btn.innerText = task.options[i];
      btn.className = 'option-btn';
      btn.setAttribute('data-index', i);
      btn.onclick = function() {
        var hiddenInput = document.getElementById('code-input');
        hiddenInput.value = this.getAttribute('data-index');
        var allBtns = workspace.querySelectorAll('button');
        for (var j = 0; j < allBtns.length; j++) allBtns[j].classList.remove('selected');
        this.classList.add('selected');
      };
      workspace.appendChild(btn);
    }
  }
  else if (task.type === "D") {
    var hidden = document.createElement('input');
    hidden.type = 'hidden';
    hidden.id = 'code-input';
    workspace.appendChild(hidden);
    
    for (var i = 0; i < task.lines.length; i++) {
      var div = document.createElement('div');
      div.innerText = task.lines[i];
      div.className = 'code-line';
      div.setAttribute('data-line', i);
      div.onclick = function() {
        var hiddenInput = document.getElementById('code-input');
        hiddenInput.value = this.getAttribute('data-line');
        var allDivs = workspace.querySelectorAll('.code-line');
        for (var j = 0; j < allDivs.length; j++) allDivs[j].classList.remove('selected');
        this.classList.add('selected');
      };
      workspace.appendChild(div);
    }
  }
  
  document.getElementById('btn-next').style.display = 'none';
  document.getElementById('btn-check').style.display = 'inline-block';
}

function checkAnswer() {
  var task = topicsData[currentTopicIndex].tasks[currentTaskIndex];
  var resultEl = document.getElementById('task-result');
  var errors = [];
  var isCorrect = false;
  
  if (task.type === "C") {
    var code = document.getElementById('code-input').value;
    errors = task.check(code);
    isCorrect = (errors.length === 0);
    document.getElementById('preview-frame').srcdoc = code;
  } 
  else if (task.type === "B") {
    var selected = document.getElementById('code-input').value;
    if (selected === "") errors.push("Выберите вариант ответа.");
    else isCorrect = (parseInt(selected) === task.answer);
  }
  else if (task.type === "D") {
    var selected = document.getElementById('code-input').value;
    if (selected === "") errors.push("Кликните на строку с ошибкой.");
    else isCorrect = (parseInt(selected) === task.errorLine);
  }
  
  if (isCorrect) {
    resultEl.innerText = "Верно! Отличная работа.";
    resultEl.className = "result-msg success";
    document.getElementById('btn-check').style.display = 'none';
    document.getElementById('btn-next').style.display = 'inline-block';
    completedTasks++;
    updateProgress();
  } else {
    currentAttempt++;
    if (currentAttempt >= 3) {
      resultEl.innerHTML = "Попытки закончились. Правильный ответ показан.";
      resultEl.className = "result-msg error";
      document.getElementById('btn-check').style.display = 'none';
      document.getElementById('btn-next').style.display = 'inline-block';
    } else {
      resultEl.innerHTML = "Почти! Подсказка:<br>" + (errors.length > 0 ? errors.join("<br>") : "Проверьте ваш код или выбор.");
      resultEl.className = "result-msg error";
    }
  }
}

function nextTask() {
  currentTaskIndex++;
  loadTask();
}

function updateProgress() {
  var percent = (completedTasks / totalTasks) * 100;
  document.getElementById('progress-bar').style.width = percent + "%";
}

function restartApp() {
  completedTasks = 0;
  currentTopicIndex = 0;
  currentTaskIndex = 0;
  updateProgress();
  showScreen('screen-welcome');
}

window.onload = function() {
  renderTopics();
  updateProgress();
};