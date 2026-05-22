const takroriyMassiv = [1, 2, 2, 3, 4, 4, 4, 5, 1];

// "Set" obyekti faqat takrorlanmas qiymatlarni saqlaydi
const tozalanganMassiv = [...new Set(takroriyMassiv)];

console.log(tozalanganMassiv); // Natija: [1, 2, 3, 4, 5]