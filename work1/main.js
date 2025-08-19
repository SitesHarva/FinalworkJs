const inputValue = document.getElementById('inputNameValue');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('list');
const sortNameBtn = document.getElementById('sortByNameBtn');
const sortValueBtn = document.getElementById('sortByValueBtn');
const deleteBtn = document.getElementById('deleteBtn');

const text = [];

// перевіряє правильність через RegExp
addBtn.onclick = function() {
    const value = inputValue.value.trim();
    const parts = value.split('=');
    const regex = /^[a-zA-Z0-9]+$/;

    if (parts.length === 2 && regex.test(parts[0].trim()) && regex.test(parts[1].trim())) {
        text.push(value);
        console.log(text);
        addValue();
        inputValue.value = '';
    } else {
        throw new Error('Не корректно введено значення');
    };
    
};

// додає елемент
function addValue() {
    list.innerHTML = ''

    text.forEach((value) => {
        let item = document.createElement('li');
        list.appendChild(item);
        item.innerText = value;

        item.onclick = function() {
        item.classList.toggle('selected');
        }
    });
};

// сортує по name
sortNameBtn.onclick = function() {
    text.sort((a, b) => {
        const nameA = a.split('=')[0].trim();
        const nameB = b.split('=')[0].trim();
        return nameA.localeCompare(nameB);
    });
    addValue();
};

// сортує по value
sortValueBtn.onclick = function() {
    text.sort((a, b) => {
        const valueA = a.split('=')[1].trim();
        const valueB = b.split('=')[1].trim();
        return valueA.localeCompare(valueB);
    });
    addValue();
}

// видалення з можливістю вибору елементів.
deleteBtn.onclick = function() {
    const allItems = list.querySelectorAll('li');
    const indexOfItems = [];

    allItems.forEach((li, index) => {
        if (li.classList.contains('selected')) {
            indexOfItems.push(index);
        } 
    });

    indexOfItems.reverse().forEach((index) => {
        text.splice(index, 1);
    });

    addValue();
};