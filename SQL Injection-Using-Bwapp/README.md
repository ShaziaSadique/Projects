# SQL Injection Using bWAPP

## Overview

This project documents hands-on practice with SQL Injection vulnerabilities using **bWAPP (Buggy Web Application)** in a controlled lab environment.

The exercises focus on understanding how SQL injection vulnerabilities occur, how user input can affect database queries, and how different HTTP request methods can be tested using Burp Suite.

## Objectives

- Understand the fundamentals of SQL Injection.
- Identify vulnerable input parameters.
- Explore SQL injection through GET and POST requests.
- Test SQL injection in AJAX/JSON-based requests.
- Analyse application responses and database behaviour.
- Practise intercepting and modifying HTTP requests using Burp Suite.

## Lab Environment

| Component | Description |
|---|---|
| Operating System | Kali Linux |
| Vulnerable Application | bWAPP |
| Testing Tool | Burp Suite |
| Browser | Firefox |
| Database | MySQL |

## SQL Injection Exercises

The following exercises were performed:

| No. | Exercise | Description |
|---|---|---|
| 01 | SQLi GET Select | Tested SQL injection through GET parameters in SELECT queries. |
| 02 | SQLi GET Search | Explored SQL injection in search functionality using GET requests. |
| 03 | SQLi POST Select | Tested SQL injection through POST request parameters. |
| 04 | SQLi POST Search | Explored SQL injection in search functionality using POST requests. |
| 05 | SQLi AJAX/JSON | Investigated SQL injection in AJAX-based requests using JSON data. |

## Tools Used

- **bWAPP:** Vulnerable web application for practising web security testing.
- **Burp Suite:** Intercepting, inspecting, and modifying HTTP requests.
- **Kali Linux:** Testing environment.
- **Firefox:** Browser used to access the vulnerable application.
- **MySQL:** Database technology used by the application.

## Key Learnings

Through these exercises, I gained practical experience in:

- Understanding how SQL injection vulnerabilities affect database queries.
- Identifying potentially vulnerable parameters.
- Testing GET and POST request handling.
- Inspecting AJAX/JSON requests.
- Using Burp Suite Proxy and Repeater for request analysis.
- Observing how application responses can reveal database behaviour.

## Disclaimer

This project was conducted in a controlled environment using bWAPP, an intentionally vulnerable web application.

All testing was performed for educational purposes. These techniques should only be practised on systems where explicit permission has been granted.
 
## Author

**Shazia Sadique**
