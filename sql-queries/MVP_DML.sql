INSERT INTO Department VALUES ('Data Science'), ('Data System and Robotics'), ('Digitalization, Democracy and Governance'), ('Digital Business Innovation'), ('Human-Computer Interaction (HCI) and Design'), ('Play, Culture and AI'), ('Software Engineering'), ('Technologies in Practice'), ('Theoretical Computer Science');

WITH new_person AS (
    INSERT INTO Person (Fullname) 
    VALUES ('Maja Kjærulff')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId,
    Portrait,
    ItuUsername,
    HoursPerWeek,
    StartDate,
    EndDate,
    DepartmentHead,
    DepartmentId
)
SELECT
    Id,
    'maja.jpg',
    'majkj',
    0.0,
    '2024-08-31',
    '2027-01-01', 
    false,
    'Theoretical Computer Science'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Pauline Hansen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId,
    Portrait,
    ItuUsername,
    HoursPerWeek,
    StartDate,
    EndDate,
    DepartmentHead, 
    DepartmentId
)
SELECT
    Id,
    'xyz.jpg',
    'xyz',
    0.0,
    '2024-08-30',
    '2026-06-30', 
    false, 
    'Human-Computer Interaction (HCI) and Design'
FROM new_person;


WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Jane Doe')
    RETURNING Id
)
INSERT INTO Placeholder(
    PersonId
)
SELECT Id FROM new_person; 

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department)
VALUES ('4F16', '20.0', 'EHK', 'openArea', 4, 'Theoretical Computer Science');

INSERT INTO Desk (Id, SpaceId) VALUES ('4T090', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T092', '4F16');

INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (1, '4T092', '2024-08-31');

INSERT INTO Positions (Position, ItuUsername) VALUES ('Student', 'majkj'); 
INSERT INTO Positions (Position, ItuUsername) VALUES ('TA', 'majkj'); 
INSERT INTO Positions (Position, ItuUsername) VALUES ('Student', 'palh'); 

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Sofus Wrisberg')
    RETURNING Id
)
INSERT INTO Guest (
    PersonId, 
    Email, 
    StartDate
)
SELECT Id, 'sowr@itu.dk', '2024-08-31' FROM new_person; 

-- INSERT EHK 4th floor spaces into Databse (NOT DONE 24/2)
INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F10', 120.5, 'EHK', 'openArea', 4, 'Software Engineering');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F11', 95.0, 'EHK', 'openArea', 4, 'Data Science');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F16', 150.75, 'EHK', 'openArea', 4, 'Human-Computer Interaction (HCI) and Design');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F21', 60.25, 'EHK', 'openArea', 4, 'Theoretical Computer Science');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F23', 110.0, 'EHK', 'openArea', 4, 'Digital Business Innovation');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F25', 175.4, 'EHK', 'openArea', 4, 'Data System and Robotics');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F27', 45.8, 'EHK', 'openArea', 4, 'Play, Culture and AI');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F31', 130.6, 'EHK', 'openArea', 4, 'Technologies in Practice');

-- INSERT EHK 4th floor Desks into Database (NOT DONE 24/2)
INSERT INTO Desk (Id, SpaceId) VALUES ('4T001', '4F11');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T002', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T003', '4F11');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T004', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T005', '4F11');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T006', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T007', '4F11');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T008', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T010', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T011', '4F11');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T012', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T014', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T016', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T018', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T020', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T022', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T024', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T026', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T028', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T030', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T032', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T032a', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T034', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T036', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T036a', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T038', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T038a', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T046d', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T046e', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T039', '4F21');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T040', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T040a', '4F10');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T041', '4F23');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T043', '4F23');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T045', '4F23');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T046', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T046a', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T047', '4F23');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T048', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T048a', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T046b', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T046c', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T049', '4F23');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T050', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T051', '4F23');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T052', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T053', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T054', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T055', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T056', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T057', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T058', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T059', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T060', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T061', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T062', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T063', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T064', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T066', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T067', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T068', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T069', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T070', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T071', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T072', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T073', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T074', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T075', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T076', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T077', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T078', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T079', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T080', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T081', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T082', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T083', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T084', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T085', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T086', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T087', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T088', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T089', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T090', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T091', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T092', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T093', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T095', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T097', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T097a', '4F27');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T099', '4F25');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T101', '4F31');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T103', '4F31');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T105', '4F31');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T107', '4F31');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T109', '4F31');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T111', '4F31');

-- inserting Employee dummy data in Person/Employee table
WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Anders Holmgaard')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'anders.jpg', 'anho', 37.0,
    '2023-02-01', NULL, false, 'Data Science'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Sofie Lind Rasmussen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'sofie.jpg', 'solr', 30.0,
    '2022-09-15', NULL, true, 'Software Engineering'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Jonas Mikkelsen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'jonas.jpg', 'jomi', 37.0,
    '2021-01-10', NULL, false, 'Theoretical Computer Science'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Freja Nielsen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'freja.jpg', 'frni', 25.0,
    '2024-03-01', '2026-03-01', false, 'Human-Computer Interaction (HCI) and Design'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Lars Petersen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'lars.jpg', 'lape', 37.0,
    '2019-08-01', NULL, true, 'Data System and Robotics'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Camilla Sørensen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'camilla.jpg', 'caso', 32.0,
    '2020-05-20', NULL, false, 'Digital Business Innovation'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Emil Christensen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'emil.jpg', 'emch', 37.0,
    '2018-11-01', NULL, false, 'Technologies in Practice'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Nanna Østergaard')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'nanna.jpg', 'naos', 28.0,
    '2023-06-15', '2025-06-14', false, 'Play, Culture and AI'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Mikkel Andersen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'mikkel.jpg', 'mian', 37.0,
    '2017-04-01', NULL, true, 'Data Science'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Ida Thomsen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'ida.jpg', 'idth', 20.0,
    '2024-01-01', '2026-12-31', false, 'Digitalization, Democracy and Governance'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Rasmus Eriksen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'rasmus.jpg', 'raer', 37.0,
    '2016-02-15', NULL, false, 'Software Engineering'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Helene Kristensen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'helene.jpg', 'hekr', 34.0,
    '2022-07-01', NULL, false, 'Human-Computer Interaction (HCI) and Design'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Victor Lund')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'victor.jpg', 'vilu', 37.0,
    '2015-09-01', NULL, true, 'Technologies in Practice'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Sara Bak')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'sara.jpg', 'saba', 29.0,
    '2023-10-01', '2026-09-30', false, 'Play, Culture and AI'
FROM new_person;

WITH new_person AS (
    INSERT INTO Person (Fullname)
    VALUES ('Oliver Hansen')
    RETURNING Id
)
INSERT INTO Employee (
    PersonId, Portrait, ItuUsername, HoursPerWeek,
    StartDate, EndDate, DepartmentHead, DepartmentId
)
SELECT
    Id, 'oliver.jpg', 'olha', 37.0,
    '2020-01-01', NULL, false, 'Digital Business Innovation'
FROM new_person;


-- For inserting dummy data into Placement table
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (16, '4T001', '2023-02-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (17, '4T002', '2022-09-15');
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (3, '4T039', '2021-01-10');
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (5, '4T053', '2019-08-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (6, '4T041', '2020-05-20');
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (7, '4T101', '2018-11-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (9, '4T003', '2017-04-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (11, '4T004', '2016-02-15');
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (12, '4T046', '2022-07-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (13, '4T103', '2015-09-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (15, '4T043', '2020-01-01');

INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (4, '4T046a', '2024-03-01', '2026-03-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (8, '4T057', '2023-06-15', '2025-06-14');
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (10, '4T045', '2024-01-01', '2026-12-31');
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (14, '4T059', '2023-10-01', '2026-06-30');

-- Adding more placements on one desk
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (19, '4T046a', '2026-04-01', '2027-06-01');

-- joining Desk + Placement - getting valid placements
SELECT Desk.Id, Desk.SpaceId, Placement.PersonId, Placement.ValidFrom, Placement.ValidTo
FROM Desk inner join Placement ON Desk.Id = Placement.DeskId
WHERE (CURRENT_DATE BETWEEN Placement.ValidFrom AND Placement.ValidTo) OR (CURRENT_DATE >= Placement.ValidFrom AND ValidTo IS NULL) ;

-- Joining Desk + Placement + Employee
SELECT Desk.Id, Desk.SpaceId, Placement.PersonId, Placement.ValidFrom, Placement.ValidTo, Employee.ItuUsername
FROM Desk inner join Placement ON Desk.Id = Placement.DeskId 
INNER JOIN Employee ON Placement.PersonId = Employee.PersonId;

-- Joining Desk + Placement + Employee - getting valid placements
WITH Placeholders (Fullname, PersonId) AS (
    SELECT Person.Fullname, Placeholder.PersonId FROM 
    Placeholder INNER JOIN Person ON Placeholder.PersonId = Person.Id
)

SELECT Desk.Id, Desk.SpaceId, Placement.PersonId, CONCAT (Employee.ItuUsername, Guest.Email, Placeholders.Fullname) Id
--Employee.ItuUsername || Guest.Email || Placeholders.Fullname AS id
FROM Desk inner join Placement ON Desk.Id = Placement.DeskId 
FULL JOIN Guest ON Placement.PersonId = Guest.PersonId 
FULL JOIN Placeholders ON Placement.PersonId = Placeholders.PersonId
FULL JOIN Employee ON Placement.PersonId = Employee.PersonId
WHERE (CURRENT_DATE BETWEEN Placement.ValidFrom AND Placement.ValidTo) OR (CURRENT_DATE >= Placement.ValidFrom AND ValidTo IS NULL)
AND Desk.Id IS NOT NULL;

-- Getting valid placements in a set time interval
SELECT pl.deskid, pe.fullname, pl.validfrom, pl.validto FROM placement pl
JOIN person pe ON pl.personid = pe.id
WHERE pl.validfrom < '2026-10-01' AND (pl.validto is null OR pl.validto >= '2026-01-01')
ORDER BY pl.deskid, pl.validfrom;

-- query for getting placements + all desks
WITH Placeholders (Fullname, PersonId) AS (
    SELECT Person.Fullname, Placeholder.PersonId FROM 
    Placeholder INNER JOIN Person ON Placeholder.PersonId = Person.Id
)
SELECT Desk.Id, Desk.SpaceId, CONCAT (Employee.ItuUsername, Guest.Email, Placeholders.Fullname) as Person, Placement.ValidFrom, Placement.ValidTo
FROM Desk LEFT JOIN Placement ON Desk.Id = Placement.DeskId 
FULL JOIN Guest ON Placement.PersonId = Guest.PersonId 
FULL JOIN Placeholders ON Placement.PersonId = Placeholders.PersonId
FULL JOIN Employee ON Placement.PersonId = Employee.PersonId
WHERE Placement.ValidFrom  < '2026-10-01' AND (Placement.ValidTo IS NULL OR Placement.ValidTo >= '2025-07-01')
OR (Placement.DeskId IS NULL AND Employee.ItuUsername IS NULL)
ORDER BY Placement.DeskId, Placement.ValidFrom;

-- insert data into users table
insert into users (email, password_hash) values ('majkj@itu.dk', '$2a$12$REnxATFR4AKFpP/LpX4q0OEdJ4.H5lV8nS5fr80fPLv/9ODaF5zBC');
insert into users (email, password_hash) values ('palh@itu.dk', '$2a$12$FW6ritJce5judX.X.lc3HO2oUrCAVbTIIiQEgBokapXOiKF5qsxsq');

-- insert color values into department table
update department set color = ('#529551') where departmentname = 'Data Science';
update department set color = ('#b31682') where departmentname = 'Data System and Robotics';
update department set color = ('#dd7711') where departmentname = 'Digitalization, Democracy and Governance';
update department set color = ('#27d5a3') where departmentname = 'Digital Business Innovation';
update department set color = ('#2255cc') where departmentname = 'Human-Computer Interaction (HCI) and Design';
update department set color = ('#faca15') where departmentname = 'Play, Culture and AI';
update department set color = ('#cc4154') where departmentname = 'Software Engineering';
update department set color = ('#e673c1') where departmentname = 'Technologies in Practice';
update department set color = ('#bb7ef0') where departmentname = 'Theoretical Computer Science';

-- query for desk and department data
select d.id, de.color, d.x, d.y, d.rotation
from desk d 
left join space s on d.spaceid = s.id 
join department de on s.department = de.departmentname;

-- insert coordinates and rotation to desk table
UPDATE Desk SET x = 127, y = 1246, rotation = 90 WHERE id = '4T001';
UPDATE Desk SET x = 1321, y = 1102, rotation = 0 WHERE id = '4T002';
UPDATE Desk SET x = 151, y = 1246, rotation = 270 WHERE id = '4T003';
UPDATE Desk SET x = 1321, y = 1078, rotation = 180 WHERE id = '4T004';
UPDATE Desk SET x = 68, y = 1224, rotation = 0 WHERE id = '4T005';
UPDATE Desk SET x = 1170, y = 1004, rotation = 0 WHERE id = '4T006';
UPDATE Desk SET x = 68, y = 1203, rotation = 180 WHERE id = '4T007';
UPDATE Desk SET x = 1258, y = 997, rotation = 0 WHERE id = '4T008';
UPDATE Desk SET x = 1333, y = 997, rotation = 0 WHERE id = '4T010';
UPDATE Desk SET x = 71, y = 1122, rotation = 180 WHERE id = '4T011';
UPDATE Desk SET x = 1170, y = 980, rotation = 180 WHERE id = '4T012';
UPDATE Desk SET x = 1258, y = 975, rotation = 180 WHERE id = '4T014';
UPDATE Desk SET x = 1333, y = 975, rotation = 180 WHERE id = '4T016';
UPDATE Desk SET x = 1173, y = 908, rotation = 0 WHERE id = '4T018';
UPDATE Desk SET x = 1258, y = 894, rotation = 0 WHERE id = '4T020';
UPDATE Desk SET x = 1319, y = 894, rotation = 0 WHERE id = '4T022';
UPDATE Desk SET x = 1173, y = 884, rotation = 180 WHERE id = '4T024';
UPDATE Desk SET x = 1258, y = 871, rotation = 180 WHERE id = '4T026';
UPDATE Desk SET x = 1319, y = 871, rotation = 180 WHERE id = '4T028';
UPDATE Desk SET x = 1173, y = 805, rotation = 0 WHERE id = '4T030';
UPDATE Desk SET x = 1319, y = 790, rotation = 0 WHERE id = '4T032';
UPDATE Desk SET x = 1258, y = 790, rotation = 0 WHERE id = '4T032a';
UPDATE Desk SET x = 1173, y = 782, rotation = 180 WHERE id = '4T034';
UPDATE Desk SET x = 1319, y = 768, rotation = 180 WHERE id = '4T036';
UPDATE Desk SET x = 1258, y = 768, rotation = 180 WHERE id = '4T036a';
UPDATE Desk SET x = 1161, y = 719, rotation = 0 WHERE id = '4T038';
UPDATE Desk SET x = 1210, y = 719, rotation = 0 WHERE id = '4T038a';
UPDATE Desk SET x = 1161, y = 633, rotation = 0 WHERE id = '4T046d';
UPDATE Desk SET x = 1210, y = 633, rotation = 0 WHERE id = '4T046e';
UPDATE Desk SET x = 521, y = 483, rotation = 270 WHERE id = '4T039';
UPDATE Desk SET x = 1161, y = 697, rotation = 180 WHERE id = '4T040';
UPDATE Desk SET x = 1210, y = 697, rotation = 180 WHERE id = '4T040a';
UPDATE Desk SET x = 302, y = 559, rotation = 90 WHERE id = '4T041';
UPDATE Desk SET x = 326, y = 559, rotation = 270 WHERE id = '4T043';
UPDATE Desk SET x = 314, y = 527, rotation = 180 WHERE id = '4T045';
UPDATE Desk SET x = 1161, y = 547, rotation = 0 WHERE id = '4T046';
UPDATE Desk SET x = 1210, y = 547, rotation = 0 WHERE id = '4T046a';
UPDATE Desk SET x = 212, y = 517, rotation = 270 WHERE id = '4T047';
UPDATE Desk SET x = 1161, y = 525, rotation = 180 WHERE id = '4T048';
UPDATE Desk SET x = 1210, y = 525, rotation = 180 WHERE id = '4T048a';
UPDATE Desk SET x = 1161, y = 611, rotation = 180 WHERE id = '4T046b';
UPDATE Desk SET x = 1210, y = 611, rotation = 180 WHERE id = '4T046c';
UPDATE Desk SET x = 275, y = 475, rotation = 90 WHERE id = '4T049';
UPDATE Desk SET x = 1282, y = 499, rotation = 0 WHERE id = '4T050';
UPDATE Desk SET x = 300, y = 475, rotation = 270 WHERE id = '4T051';
UPDATE Desk SET x = 1329, y = 499, rotation = 0 WHERE id = '4T052';
UPDATE Desk SET x = 131, y = 559, rotation = 90 WHERE id = '4T053';
UPDATE Desk SET x = 1282, y = 477, rotation = 180 WHERE id = '4T054';
UPDATE Desk SET x = 156, y = 559, rotation = 270 WHERE id = '4T055';
UPDATE Desk SET x = 1329, y = 477, rotation = 180 WHERE id = '4T056';
UPDATE Desk SET x = 65, y = 534, rotation = 0 WHERE id = '4T057';
UPDATE Desk SET x = 1166, y = 456, rotation = 0 WHERE id = '4T058';
UPDATE Desk SET x = 154, y = 497, rotation = 270 WHERE id = '4T059';
UPDATE Desk SET x = 1216, y = 456, rotation = 0 WHERE id = '4T060';
UPDATE Desk SET x = 65, y = 478, rotation = 0 WHERE id = '4T061';
UPDATE Desk SET x = 1166, y = 435, rotation = 180 WHERE id = '4T062';
UPDATE Desk SET x = 65, y = 455, rotation = 180 WHERE id = '4T063';
UPDATE Desk SET x = 1216, y = 435, rotation = 180 WHERE id = '4T064';
UPDATE Desk SET x = 1316, y = 394, rotation = 0 WHERE id = '4T066';
UPDATE Desk SET x = 70, y = 374, rotation = 0 WHERE id = '4T067';
UPDATE Desk SET x = 1316, y = 372, rotation = 180 WHERE id = '4T068';
UPDATE Desk SET x = 109, y = 374, rotation = 0 WHERE id = '4T069';
UPDATE Desk SET x = 1205, y = 310, rotation = 0 WHERE id = '4T070';
UPDATE Desk SET x = 70, y = 350, rotation = 180 WHERE id = '4T071';
UPDATE Desk SET x = 1205, y = 288, rotation = 180 WHERE id = '4T072';
UPDATE Desk SET x = 109, y = 350, rotation = 180 WHERE id = '4T073';
UPDATE Desk SET x = 1331, y = 290, rotation = 0 WHERE id = '4T074';
UPDATE Desk SET x = 211, y = 325, rotation = 0 WHERE id = '4T075';
UPDATE Desk SET x = 1331, y = 268, rotation = 180 WHERE id = '4T076';
UPDATE Desk SET x = 211, y = 303, rotation = 180 WHERE id = '4T077';
UPDATE Desk SET x = 1205, y = 231, rotation = 180 WHERE id = '4T078';
UPDATE Desk SET x = 70, y = 269, rotation = 0 WHERE id = '4T079';
UPDATE Desk SET x = 1292, y = 221, rotation = 0 WHERE id = '4T080';
UPDATE Desk SET x = 109, y = 269, rotation = 0 WHERE id = '4T081';
UPDATE Desk SET x = 1292, y = 197, rotation = 180 WHERE id = '4T082';
UPDATE Desk SET x = 70, y = 248, rotation = 180 WHERE id = '4T083';
UPDATE Desk SET x = 1170, y = 131, rotation = 90 WHERE id = '4T084';
UPDATE Desk SET x = 109, y = 248, rotation = 180 WHERE id = '4T085';
UPDATE Desk SET x = 1170, y = 66, rotation = 90 WHERE id = '4T086';
UPDATE Desk SET x = 211, y = 234, rotation = 0 WHERE id = '4T087';
UPDATE Desk SET x = 1195, y = 67, rotation = 270 WHERE id = '4T088';
UPDATE Desk SET x = 68, y = 197, rotation = 180 WHERE id = '4T089';
UPDATE Desk SET x = 1302, y = 96, rotation = 0 WHERE id = '4T090';
UPDATE Desk SET x = 68, y = 143, rotation = 180 WHERE id = '4T091';
UPDATE Desk SET x = 1195, y = 131, rotation = 270 WHERE id = '4T092';
UPDATE Desk SET x = 100, y = 71, rotation = 90 WHERE id = '4T093';
UPDATE Desk SET x = 124, y = 71, rotation = 270 WHERE id = '4T095';
UPDATE Desk SET x = 214, y = 71, rotation = 90 WHERE id = '4T097';
UPDATE Desk SET x = 363, y = 101, rotation = 90 WHERE id = '4T097a';
UPDATE Desk SET x = 238, y = 71, rotation = 270 WHERE id = '4T099';
UPDATE Desk SET x = 506, y = 84, rotation = 90 WHERE id = '4T101';
UPDATE Desk SET x = 530, y = 84, rotation = 270 WHERE id = '4T103';
UPDATE Desk SET x = 635, y = 141, rotation = 90 WHERE id = '4T105';
UPDATE Desk SET x = 657, y = 141, rotation = 270 WHERE id = '4T107';
UPDATE Desk SET x = 635, y = 76, rotation = 90 WHERE id = '4T109';
UPDATE Desk SET x = 657, y = 76, rotation = 270 WHERE id = '4T111';

-- get placement info
WITH Placeholders (Fullname, PersonId) AS (
    SELECT Person.Fullname, Placeholder.PersonId FROM 
    Placeholder INNER JOIN Person ON Placeholder.PersonId = Person.Id
)
SELECT Placement.DeskId, CONCAT (Employee.ItuUsername, Guest.Email, Placeholders.Fullname) as Person, d.x, d.y
FROM Placement
FULL JOIN Guest ON Placement.PersonId = Guest.PersonId 
FULL JOIN Placeholders ON Placement.PersonId = Placeholders.PersonId
FULL JOIN Employee ON Placement.PersonId = Employee.PersonId
LEFT JOIN Desk d ON Placement.deskid = d.id
WHERE Placement.ValidFrom  < '2026-04-01' AND (Placement.ValidTo IS NULL OR Placement.ValidTo >= '2026-04-01')
AND Placement.DeskId LIKE '4T%';

-- with placeholder
WITH Placeholders (Fullname, PersonId) AS (
    SELECT Person.Fullname, Placeholder.PersonId FROM 
    Placeholder INNER JOIN Person ON Placeholder.PersonId = Person.Id
)
SELECT Placement.DeskId, CONCAT (Employee.ItuUsername, Guest.Email, Placeholders.Fullname) as Person, d.x, d.y
FROM Placement
FULL JOIN Guest ON Placement.PersonId = Guest.PersonId 
FULL JOIN Placeholders ON Placement.PersonId = Placeholders.PersonId
FULL JOIN Employee ON Placement.PersonId = Employee.PersonId
LEFT JOIN Desk d ON Placement.deskid = d.id
WHERE Placement.ValidFrom  < CURRENT_DATE AND (Placement.ValidTo IS NULL OR Placement.ValidTo >= CURRENT_DATE)
AND Placement.DeskId LIKE $1 || '%';

-- with placeholders
WITH Placeholders (Fullname, PersonId) AS (
    SELECT Person.Fullname, Placeholder.PersonId FROM 
    Placeholder INNER JOIN Person ON Placeholder.PersonId = Person.Id
)
SELECT Placement.PersonId, Placement.DeskId, CONCAT (Employee.ItuUsername, Guest.Email, Placeholders.Fullname) as Person 
FROM Placement
FULL JOIN Guest ON Placement.PersonId = Guest.PersonId 
FULL JOIN Placeholders ON Placement.PersonId = Placeholders.PersonId
FULL JOIN Employee ON Placement.PersonId = Employee.PersonId
WHERE Placement.ValidFrom  < CURRENT_DATE AND (Placement.ValidTo IS NULL OR Placement.ValidTo >= CURRENT_DATE)
AND Placement.DeskId LIKE $1 || '%';


-- get people with no placement today
SELECT p.*
      FROM person p
      LEFT JOIN placement pl
        ON p.id = pl.personid
        AND pl.date = CURRENT_DATE
      WHERE pl.personid IS NULL;

-- query for getting people without a placement at current_date
WITH Placeholders (Fullname, PersonId) AS (
    SELECT Person.Fullname, Placeholder.PersonId FROM 
    Placeholder INNER JOIN Person ON Placeholder.PersonId = Person.Id
)
SELECT CONCAT (Employee.ItuUsername, Guest.Email, Placeholders.Fullname) as Person
FROM Person p
FULL JOIN Guest ON p.id = Guest.PersonId 
FULL JOIN Placeholders ON p.id = Placeholders.PersonId
FULL JOIN Employee ON p.id = Employee.PersonId
LEFT JOIN Placement pl 
    ON p.id = pl.personid
    AND pl.ValidFrom  < CURRENT_DATE AND (pl.ValidTo IS NULL OR pl.ValidTo >= CURRENT_DATE)
WHERE pl.personid IS NULL; 
