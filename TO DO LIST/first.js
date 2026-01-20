form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value;

    const parent = document.createElement('div');
    parent.style.marginTop = '20px';

    const task = document.createElement('span');
    task.textContent = text;
    task.style.marginRight = '20px';

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.style.width = '50px';

    const doneBtn = document.createElement('button');
    doneBtn.textContent = 'Done';
    doneBtn.style.width = '50px';
    doneBtn.style.marginRight = '10px';

    parent.append(task);
    parent.append(deleteBtn);
    parent.append(doneBtn);

    allTasks.append(parent);

    deleteBtn.addEventListener('click', () => {
        parent.remove();
    });

    doneBtn.addEventListener('click', () => {
        task.style.textDecoration = 'line-through';
        task.style.color = 'gray';
    });

    form.reset();

});
