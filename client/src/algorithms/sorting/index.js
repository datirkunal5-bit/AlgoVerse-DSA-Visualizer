import { BUBBLE_SORT_PSEUDOCODE, generateBubbleSortSteps } from './bubbleSort.js'
import { generateHeapSortSteps, HEAP_SORT_PSEUDOCODE } from './heapSort.js'
import { generateInsertionSortSteps, INSERTION_SORT_PSEUDOCODE } from './insertionSort.js'
import { generateMergeSortSteps, MERGE_SORT_PSEUDOCODE } from './mergeSort.js'
import { generateQuickSortSteps, QUICK_SORT_PSEUDOCODE } from './quickSort.js'
import { generateSelectionSortSteps, SELECTION_SORT_PSEUDOCODE } from './selectionSort.js'

export const SORTING_ALGORITHMS = [
  {
    id: 'bubble',
    name: 'Bubble Sort',
    shortName: 'Bubble',
    description:
      'Repeatedly compares adjacent elements and swaps out-of-order pairs so the largest values bubble to the end.',
    time: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    space: 'O(1)',
    stable: true,
    inPlace: true,
    swapLabel: 'Swaps',
    pseudocode: BUBBLE_SORT_PSEUDOCODE,
    generateSteps: generateBubbleSortSteps,
    jsCode: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}`,
    javaCode: `public static void bubbleSort(int[] arr) {
  int n = arr.length;
  for (int i = 0; i < n - 1; i++) {
    boolean swapped = false;
    for (int j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        int tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        swapped = true;
      }
    }
    if (!swapped) break;
  }
}`,
  },
  {
    id: 'selection',
    name: 'Selection Sort',
    shortName: 'Selection',
    description:
      'Scans the unsorted portion to locate the minimum element and swaps it into the next sorted slot.',
    time: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    space: 'O(1)',
    stable: false,
    inPlace: true,
    swapLabel: 'Swaps',
    pseudocode: SELECTION_SORT_PSEUDOCODE,
    generateSteps: generateSelectionSortSteps,
    jsCode: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
  }
  return arr;
}`,
    javaCode: `public static void selectionSort(int[] arr) {
  int n = arr.length;
  for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx != i) {
      int tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
    }
  }
}`,
  },
  {
    id: 'insertion',
    name: 'Insertion Sort',
    shortName: 'Insertion',
    description:
      'Builds a sorted prefix one element at a time by shifting larger items right to make room for the key.',
    time: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    space: 'O(1)',
    stable: true,
    inPlace: true,
    swapLabel: 'Writes',
    pseudocode: INSERTION_SORT_PSEUDOCODE,
    generateSteps: generateInsertionSortSteps,
    jsCode: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
    javaCode: `public static void insertionSort(int[] arr) {
  for (int i = 1; i < arr.length; i++) {
    int key = arr[i];
    int j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}`,
  },
  {
    id: 'merge',
    name: 'Merge Sort',
    shortName: 'Merge',
    description:
      'Recursively splits the array in half and merges sorted halves back together in guaranteed O(n log n) time.',
    time: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    space: 'O(n)',
    stable: true,
    inPlace: false,
    swapLabel: 'Writes',
    pseudocode: MERGE_SORT_PSEUDOCODE,
    generateSteps: generateMergeSortSteps,
    jsCode: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const out = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    out.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return [...out, ...left.slice(i), ...right.slice(j)];
}`,
    javaCode: `public static void mergeSort(int[] arr, int left, int right) {
  if (left >= right) return;
  int mid = left + (right - left) / 2;
  mergeSort(arr, left, mid);
  mergeSort(arr, mid + 1, right);
  merge(arr, left, mid, right);
}

private static void merge(int[] arr, int l, int m, int r) {
  int[] left = java.util.Arrays.copyOfRange(arr, l, m + 1);
  int[] right = java.util.Arrays.copyOfRange(arr, m + 1, r + 1);
  int i = 0, j = 0, k = l;
  while (i < left.length && j < right.length) {
    arr[k++] = (left[i] <= right[j]) ? left[i++] : right[j++];
  }
  while (i < left.length) arr[k++] = left[i++];
  while (j < right.length) arr[k++] = right[j++];
}`,
  },
  {
    id: 'quick',
    name: 'Quick Sort',
    shortName: 'Quick',
    description:
      'Partitions elements around a pivot so smaller values sit left and larger values sit right, then recurses in place.',
    time: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    space: 'O(log n)',
    stable: false,
    inPlace: true,
    swapLabel: 'Swaps',
    pseudocode: QUICK_SORT_PSEUDOCODE,
    generateSteps: generateQuickSortSteps,
    jsCode: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low >= high) return arr;
  const p = partition(arr, low, high);
  quickSort(arr, low, p - 1);
  quickSort(arr, p + 1, high);
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
    javaCode: `public static void quickSort(int[] arr, int low, int high) {
  if (low >= high) return;
  int p = partition(arr, low, high);
  quickSort(arr, low, p - 1);
  quickSort(arr, p + 1, high);
}

private static int partition(int[] arr, int low, int high) {
  int pivot = arr[high], i = low - 1;
  for (int j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      int tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
  }
  int tmp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = tmp;
  return i + 1;
}`,
  },
  {
    id: 'heap',
    name: 'Heap Sort',
    shortName: 'Heap',
    description:
      'Turns the array into a max-heap, then repeatedly moves the largest root value to the end and restores heap order.',
    time: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    space: 'O(1)',
    stable: false,
    inPlace: true,
    swapLabel: 'Swaps',
    pseudocode: HEAP_SORT_PSEUDOCODE,
    generateSteps: generateHeapSortSteps,
    jsCode: `function heapSort(arr) {
  const n = arr.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    heapify(arr, end, 0);
  }
  return arr;
}

function heapify(arr, size, root) {
  let largest = root;
  const left = 2 * root + 1, right = 2 * root + 2;
  if (left < size && arr[left] > arr[largest]) largest = left;
  if (right < size && arr[right] > arr[largest]) largest = right;
  if (largest !== root) {
    [arr[root], arr[largest]] = [arr[largest], arr[root]];
    heapify(arr, size, largest);
  }
}`,
    javaCode: `public static void heapSort(int[] arr) {
  int n = arr.length;
  for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
  for (int end = n - 1; end > 0; end--) {
    int tmp = arr[0]; arr[0] = arr[end]; arr[end] = tmp;
    heapify(arr, end, 0);
  }
}

private static void heapify(int[] arr, int size, int root) {
  int largest = root, left = 2 * root + 1, right = 2 * root + 2;
  if (left < size && arr[left] > arr[largest]) largest = left;
  if (right < size && arr[right] > arr[largest]) largest = right;
  if (largest != root) {
    int tmp = arr[root]; arr[root] = arr[largest]; arr[largest] = tmp;
    heapify(arr, size, largest);
  }
}`,
  },
]

export function getSortingAlgorithm(id) {
  return SORTING_ALGORITHMS.find((algo) => algo.id === id) ?? SORTING_ALGORITHMS[0]
}
