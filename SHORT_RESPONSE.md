# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim. 

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content). 

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**

Functions like `fetch()`, which returns a promise, are **asynchronous**. This means that they don't block later code from running while they are being processed. It is so important to be able to execute code asynchronously because we don't want our entire program to come to a halt if one part of it hasn't fully loaded yet.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**

Although `GET` and `POST` are both **HTTP** methods, `GET` requests to get data from an **API's** dataset while `POST` requests to create data that will be added to its dataset. An example of a `GET` request would be having the data of a webpage be loaded onto your screen. An `POST` request on the other hand would be submitting your email and password when logging into a program.
 

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**

**Vite** is a web project building tool that allows you to deploy a server and serve local files over HTTP. This prevents us from getting CORS errors that are there for website security. An alternative to Vite would be using Vs Code's live server extension which also allows for serving local files over HTTP.