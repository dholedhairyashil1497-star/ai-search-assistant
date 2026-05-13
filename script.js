function generateAnswer() {
  const question = document.getElementById("question").value;
  const answerBox = document.getElementById("answer");

  if(question.trim() === "") {
    answerBox.innerHTML = "Please enter a question.";
    return;
  }

  answerBox.innerHTML = `
    <strong>Question:</strong> ${question}<br><br>
    <strong>AI Answer:</strong> This is a demo AI response for your search query.
  `;
}
