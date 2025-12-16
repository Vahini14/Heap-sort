const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const treeContainer = document.getElementById('treeContainer');
const resultContainer = document.getElementById('resultContainer');
const countInput = document.getElementById('countInput');
const countBtn = document.getElementById('countBtn');
const elementsContainer = document.getElementById('elementsContainer');
const elementsBtn = document.getElementById('elementsBtn');

let count = 0;
let values = [];

countBtn.addEventListener('click', () => {
  count = parseInt(countInput.value);
  if (isNaN(count) || count <= 0) return alert("Enter a valid count!");
  step1.style.display = "none";
  step2.style.display = "block";
  elementsContainer.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const input = document.createElement('input');
    input.type = 'number';
    input.placeholder = `Value ${i+1}`;
    input.classList.add('elementInput');
    elementsContainer.appendChild(input);
  }
});

elementsBtn.addEventListener('click', () => {
  const inputs = document.querySelectorAll('.elementInput');
  values = [];
  for (let input of inputs) {
    const num = parseInt(input.value);
    if (isNaN(num)) return alert("Enter all numbers!");
    values.push(num);
  }
  step2.style.display = "none";
  treeContainer.innerHTML = '';
  resultContainer.innerHTML = '';
  animateHeapSort(values);
});

// ---------- HeapSort Animation ----------

function createNode(value, index) {
  const node = document.createElement('div');
  node.classList.add('node');
  node.textContent = value;
  node.dataset.index = index;
  treeContainer.appendChild(node);
  return node;
}

function drawLine(x1, y1, x2, y2) {
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute('x1', x1);
  line.setAttribute('y1', y1);
  line.setAttribute('x2', x2);
  line.setAttribute('y2', y2);
  return line;
}

function animateHeapSort(arr) {
  const nodes = arr.map((val, idx) => createNode(val, idx));
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '500');
  svg.style.position = 'absolute';
  svg.style.top = '0';
  svg.style.left = '0';
  treeContainer.appendChild(svg);

  function updateTreePositions() {
    const width = treeContainer.offsetWidth;
    const levelHeight = 100;
    nodes.forEach((node, idx) => {
      const level = Math.floor(Math.log2(idx + 1));
      const indexInLevel = idx - (Math.pow(2, level) - 1);
      const nodesInLevel = Math.pow(2, level);
      const x = ((indexInLevel + 0.5) * width) / nodesInLevel - 25;
      const y = level * levelHeight;
      node.style.left = x + 'px';
      node.style.top = y + 'px';
    });

    svg.innerHTML = '';
    nodes.forEach((node, idx) => {
      const left = parseFloat(node.style.left) + 25;
      const top = parseFloat(node.style.top) + 25;
      const leftChildIdx = 2 * idx + 1;
      const rightChildIdx = 2 * idx + 2;
      if (leftChildIdx < nodes.length) {
        const child = nodes[leftChildIdx];
        const childX = parseFloat(child.style.left) + 25;
        const childY = parseFloat(child.style.top) + 25;
        svg.appendChild(drawLine(left, top, childX, childY));
      }
      if (rightChildIdx < nodes.length) {
        const child = nodes[rightChildIdx];
        const childX = parseFloat(child.style.left) + 25;
        const childY = parseFloat(child.style.top) + 25;
        svg.appendChild(drawLine(left, top, childX, childY));
      }
    });
  }

  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  async function heapify(n, i) {
    let largest = i;
    const left = 2*i + 1;
    const right = 2*i + 2;

    nodes[i].classList.add('active');
    if(left<n) nodes[left].classList.add('active');
    if(right<n) nodes[right].classList.add('active');
    await sleep(600);

    if(left<n && arr[left]>arr[largest]) largest = left;
    if(right<n && arr[right]>arr[largest]) largest = right;

    if(largest !== i){
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      [nodes[i].textContent, nodes[largest].textContent] = [nodes[largest].textContent, nodes[i].textContent];
      updateTreePositions();
      await sleep(600);
      await heapify(n, largest);
    }

    nodes[i].classList.remove('active');
    if(left<n) nodes[left].classList.remove('active');
    if(right<n) nodes[right].classList.remove('active');
  }

  async function heapSort() {
    const n = arr.length;
    for(let i=Math.floor(n/2)-1;i>=0;i--) await heapify(n,i);

    for(let i=n-1;i>0;i--){
      [arr[0], arr[i]] = [arr[i], arr[0]];
      [nodes[0].textContent, nodes[i].textContent] = [nodes[i].textContent, nodes[0].textContent];
      updateTreePositions();
      await sleep(600);
      await heapify(i,0);
      // show in result
      const resNode = document.createElement('div');
      resNode.classList.add('resNode');
      resNode.textContent = arr[i];
      resultContainer.prepend(resNode);
    }
    // first node also goes to result
    const firstNode = document.createElement('div');
    firstNode.classList.add('resNode');
    firstNode.textContent = arr[0];
    resultContainer.prepend(firstNode);
  }

  updateTreePositions();
  heapSort();
}

