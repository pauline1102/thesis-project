CREATE TABLE Person (
    Id SERIAL PRIMARY KEY,
    Fullname TEXT NOT NULL
);

CREATE TABLE Guest (
    Id SERIAL PRIMARY KEY,
    PersonId INTEGER REFERENCES Person (Id),
    Email TEXT NOT NULL,
    StartDate DATE NOT NULL, 
    EndDate DATE
);


CREATE TABLE Placeholder (
    Id SERIAL PRIMARY KEY, 
    PersonId INTEGER REFERENCES Person (Id)
);

CREATE TABLE Department (
    DepartmentName TEXT PRIMARY KEY,
    color VARCHAR(20)
);

CREATE TABLE Employee (
    PersonId INTEGER REFERENCES Person (Id),
    Portrait TEXT,
    ItuUsername VARCHAR(10) PRIMARY KEY,
    HoursPerWeek REAL NOT NULL, 
    StartDate DATE NOT NULL, 
    EndDate DATE,
    DepartmentHead BOOLEAN,
    DepartmentId TEXT REFERENCES Department (DepartmentName) -- Decided that an employee can only belong to one department (in the system at least)
);

CREATE TABLE Positions (
    Position TEXT, 
    ItuUsername VARCHAR(10) REFERENCES Employee (ItuUsername),
    PRIMARY KEY (Position, ItuUsername)
); 

CREATE TABLE Space (
    Id VARCHAR(10) PRIMARY KEY,
    Area REAL NOT NULL,
    Building VARCHAR(3) NOT NULL, 
    Comment TEXT, 
    SpaceType VARCHAR(10) NOT NULL CHECK (SpaceType IN ('openArea', 'office')),
    Floor INTEGER NOT NULL, 
    Department TEXT NOT NULL REFERENCES Department (DepartmentName) 
);

CREATE TABLE Desk (
    Id VARCHAR(10) PRIMARY KEY,
    SpaceId VARCHAR(10) NOT NULL REFERENCES Space (Id),
    x INTEGER, 
    y INTEGER, 
    rotation INTEGER
);

CREATE TABLE Placement (
    PersonId INTEGER REFERENCES Person (Id), 
    DeskId VARCHAR(10) REFERENCES Desk (Id), 
    ValidFrom DATE, 
    ValidTo DATE, -- Can be NULL, will be handled in UI
    PRIMARY KEY (PersonId, DeskId, ValidFrom)
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(20) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL, 
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


-- TO DROP ALL TABLES (EXCEPT USERS)
drop table department   cascade; 
drop table desk         cascade; 
drop table employee     cascade; 
drop table guest        cascade; 
drop table person       cascade; 
drop table placeholder  cascade; 
drop table placement    cascade; 
drop table positions    cascade; 
drop table space        cascade; 