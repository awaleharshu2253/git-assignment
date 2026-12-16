create database foodorder_db;
SHOW TABLES;
use dkte_db;
CREATE TABLE students(
    rollno INT,
    name VARCHAR(20),
    email VARCHAR(50),
    city VARCHAR(15)
);
INSERT INTO students(rollno, name,email, city) VALUES(1,"Anil","anil@gmail.com","mumbai");
INSERT INTO students(rollno, name,email, city) VALUES(2,"Mukesh","mukesh@gmail.com","pune");
update students set city="pune" where rollno = 2;
 

 DELETE FROM students WHERE rollno=1;
CREATE TABLE products(
    pid INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(20),
    price DECIMAL(7,2)
);
INSERT INTO products(name,price) VALUES("Pen",20);
INSERT INTO products(name,price) VALUES("Pencil",5);
INSERT INTO products(name,price) VALUES("Book",50);
SOURCE C:/Users/harshada/MERN_PYTHON/mernpython_HarshadaAwale_101216/CLASSWORK/DAY 2/classwork-db.sql;

CREATE TABLE emp(empno INT(4), ename VARCHAR(40), job VARCHAR(40), mgr INT(4), hire DATE, sal DECIMAL(8,2), comm DECIMAL(8,2), deptno INT(4));

INSERT INTO emp VALUES (7369,'SMITH','CLERK',7902,'1980-12-17',800.00,NULL,20);
INSERT INTO emp VALUES (7499,'ALLEN','SALESMAN',7698,'1981-02-20',1600.00,300.00,30);
INSERT INTO emp VALUES (7521,'WARD','SALESMAN',7698,'1981-02-22',1250.00,500.00,30);
INSERT INTO emp VALUES (7566,'JONES','MANAGER',7839,'1981-04-02',2975.00,NULL,20);
INSERT INTO emp VALUES (7654,'MARTIN','SALESMAN',7698,'1981-09-28',1250.00,1400.00,30);
INSERT INTO emp VALUES (7698,'BLAKE','MANAGER',7839,'1981-05-01',2850.00,NULL,30);
INSERT INTO emp VALUES (7782,'CLARK','MANAGER',7839,'1981-06-09',2450.00,NULL,10);
INSERT INTO emp VALUES (7788,'SCOTT','ANALYST',7566,'1982-12-09',3000.00,NULL,20);
INSERT INTO emp VALUES (7839,'KING','PRESIDENT',NULL,'1981-11-17',5000.00,NULL,10);
INSERT INTO emp VALUES (7844,'TURNER','SALESMAN',7698,'1981-09-08',1500.00,0.00,30);
INSERT INTO emp VALUES (7876,'ADAMS','CLERK',7788,'1983-01-12',1100.00,NULL,20);
INSERT INTO emp VALUES (7900,'JAMES','CLERK',7698,'1981-12-03',950.00,NULL,30);
INSERT INTO emp VALUES (7902,'FORD','ANALYST',7566,'1981-12-03',3000.00,NULL,20);
INSERT INTO emp VALUES (7934,'MILLER','CLERK',7782,'1982-01-23',1300.00,NULL,10);

SELECT * FROM emp;
SELECT empno,ename,sal FROM emp;

SELECT empno,ename,sal,sal*0.1 FROM emp;
SELECT empno,ename,sal,sal*0.1 AS tax FROM emp;

SELECT empno,ename,sal FROM emp;
SELECT empno,ename,sal FROM emp ORDER BY ename;

SELECT empno,ename,sal FROM emp ORDER BY sal;
SELECT empno,ename,sal FROM emp ORDER BY sal DESC;

SELECT * FROM emp LIMIT 5;
SELECT * FROM emp LIMIT 3,5;


SELECT * FROM emp ORDER BY sal DESC;
SELECT * FROM emp ORDER BY sal DESC LIMIT 1;

SELECT * FROM emp ORDER BY sal DESC LIMIT 1,1;


SELECT * FROM emp WHERE job = "MANAGER";


SELECT * FROM emp WHERE job="CLERK" AND deptno=20;


SELECT empno,ename,sal,job FROM emp;
SELECT dname,loc FROM dept;

SELECT empno,ename,sal,job, dname,loc FROM emp
INNER JOIN dept ON emp.deptno = dept.deptno;


SELECT empno,ename,sal,job,dept.deptno,dname,loc FROM emp
INNER JOIN dept ON emp.deptno = dept.deptno;

SELECT e.empno,e.ename,e.sal,e.job,d.deptno,d.dname,d.loc FROM emp e
INNER JOIN dept d ON e.deptno = d.deptno;


SELECT e.ename,e.sal,e.job,d.deptno,d.dname FROM emp e 
INNER JOIN dept d ON e.deptno = d.deptno WHERE e.job = "CLERK"



SELECT e.ename,e.sal,e.job,d.deptno,d.dname FROM emp e 
INNER JOIN dept d ON e.deptno = d.deptno ORDER BY e.deptno;
