import { BINARY_SEARCH_PSEUDOCODE, generateBinarySearchSteps } from './binarySearch.js'
import { generateLinearSearchSteps, LINEAR_SEARCH_PSEUDOCODE } from './linearSearch.js'

export const SEARCHING_ALGORITHMS = [
  {
    id: 'linear',
    name: 'Linear Search',
    shortName: 'Linear',
    description:
      'Checks each element sequentially from index 0 until the target is matched or the array ends. Works on unsorted data.',
    time: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
    space: 'O(1)',
    stable: null,
    inPlace: true,
    requiresSorted: false,
    requirement: 'Any Array',
    pseudocode: LINEAR_SEARCH_PSEUDOCODE,
    generateSteps: generateLinearSearchSteps,
    jsCode: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}`,
    javaCode: `public static int linearSearch(int[] arr, int target) {
  for (int i = 0; i < arr.length; i++) {
    if (arr[i] == target) return i;
  }
  return -1;
}`,
  },
  {
    id: 'binary',
    name: 'Binary Search',
    shortName: 'Binary',
    description:
      'Repeatedly compares the target to the middle element and halves the remaining search space on every step. Requires a sorted array.',
    time: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' },
    space: 'O(1)',
    stable: null,
    inPlace: true,
    requiresSorted: true,
    requirement: 'Sorted Array',
    pseudocode: BINARY_SEARCH_PSEUDOCODE,
    generateSteps: generateBinarySearchSteps,
    jsCode: `function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
    javaCode: `public static int binarySearch(int[] arr, int target) {
  int low = 0, high = arr.length - 1;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (arr[mid] == target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
  },
]

export function getSearchingAlgorithm(id) {
  return SEARCHING_ALGORITHMS.find((algo) => algo.id === id) ?? SEARCHING_ALGORITHMS[0]
}
