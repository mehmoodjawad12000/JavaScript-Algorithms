function sortLinkedList(head) {
  if (!head) return null;
  let swapped;
  do {
    swapped = false;
    let current = head;
    while (current.next) {
      if (current.data > current.next.data) {
        let temp = current.data;
        current.data = current.next.data;
        current.next.data = temp;
        swapped = true;
      }
      current = current.next;
    }
  } while (swapped);
  return head;
}
