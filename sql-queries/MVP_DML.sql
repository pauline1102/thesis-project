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
    'palh.jpg',
    'palh',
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

-- Person 20
WITH new_person AS (
    INSERT INTO Person (Fullname) VALUES ('Sarah Jenkins') RETURNING Id
)
INSERT INTO Placeholder (PersonId) SELECT Id FROM new_person;

-- Person 21
WITH new_person AS (
    INSERT INTO Person (Fullname) VALUES ('Marcus Thorne') RETURNING Id
)
INSERT INTO Placeholder (PersonId) SELECT Id FROM new_person;

-- Person 22
WITH new_person AS (
    INSERT INTO Person (Fullname) VALUES ('Elena Rodriguez') RETURNING Id
)
INSERT INTO Placeholder (PersonId) SELECT Id FROM new_person;

-- Person 23
WITH new_person AS (
    INSERT INTO Person (Fullname) VALUES ('David Baxter') RETURNING Id
)
INSERT INTO Placeholder (PersonId) SELECT Id FROM new_person;

-- Person 24
WITH new_person AS (
    INSERT INTO Person (Fullname) VALUES ('Riley Cooper') RETURNING Id
)
INSERT INTO Placeholder (PersonId) SELECT Id FROM new_person;

-- Person 25
WITH new_person AS (
    INSERT INTO Person (Fullname) VALUES ('Samira Haddad') RETURNING Id
)
INSERT INTO Placeholder (PersonId) SELECT Id FROM new_person;

/* INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department)
VALUES ('4F16', '20.0', 'EHK', 'openArea', 4, 'Theoretical Computer Science');

INSERT INTO Desk (Id, SpaceId) VALUES ('4T090', '4F16');
INSERT INTO Desk (Id, SpaceId) VALUES ('4T092', '4F16');

INSERT INTO Placement (PersonId, DeskId, ValidFrom) VALUES (1, '4T092', '2024-08-31'); */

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

-- INSERT EHK 4th floor spaces into Databse 
INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F10', 120.5, 'EHK', 'openArea', 4, 'Software Engineering');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F11', 95.0, 'EHK', 'openArea', 4, 'Data Science');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F16', 150.75, 'EHK', 'openArea', 4, 'Human-Computer Interaction (HCI) and Design');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F21', 60.25, 'EHK', 'openArea', 4, 'Theoretical Computer Science');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F23', 110.0, 'EHK', 'openArea', 4, 'Digital Business Innovation');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F25', 175.4, 'EHK', 'openArea', 4, 'Data System and Robotics');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F27', 45.8, 'EHK', 'openArea', 4, 'Play, Culture and AI');

INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('4F31', 130.6, 'EHK', 'openArea', 4, 'Technologies in Practice');

-- insert EHk 3rd floor into space
INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('3F11', 70, 'EHK', 'openArea', 3, 'Data Science');
INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('3F18', 100, 'EHK', 'openArea', 3, 'Technologies in Practice');
INSERT INTO Space (Id, Area, Building, SpaceType, Floor, Department) VALUES ('3F29', 45, 'EHK', 'openArea', 3, 'Theoretical Computer Science');


-- INSERT EHK 4th floor Desks into Database 
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T090', '4F16', 1302, 96, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T092', '4F16', 1195, 131, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T001', '4F11', 127, 1246, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T002', '4F10', 1321, 1102, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T003', '4F11', 151, 1246, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T004', '4F10', 1321, 1078, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T005', '4F11', 68, 1224, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T006', '4F10', 1170, 1004, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T007', '4F11', 68, 1203, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T008', '4F10', 1258, 997, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T010', '4F10', 1333, 997, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T011', '4F11', 71, 1122, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T012', '4F10', 1170, 980, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T014', '4F10', 1258, 975, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T016', '4F10', 1333, 975, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T018', '4F10', 1173, 908, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T020', '4F10', 1258, 894, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T022', '4F10', 1319, 894, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T024', '4F10', 1173, 884, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T026', '4F10', 1258, 871, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T028', '4F10', 1319, 871, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T030', '4F10', 1173, 805, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T032', '4F10', 1319, 790, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T032a', '4F10', 1258, 790, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T034', '4F10', 1173, 782, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T036', '4F10', 1319, 768, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T036a', '4F10', 1258, 768, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T038', '4F10', 1161, 719, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T038a', '4F10', 1210, 719, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T046d', '4F10', 1161, 633, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T046e', '4F10', 1210, 633, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T039', '4F21', 521, 483, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T040', '4F10', 1161, 697, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T040a', '4F10', 1210, 697, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T041', '4F23', 302, 559, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T043', '4F23', 326, 559, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T045', '4F23', 314, 527, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T046', '4F16', 1161, 547, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T046a', '4F16', 1210, 547, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T047', '4F23', 212, 517, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T048', '4F16', 1161, 525, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T048a', '4F16', 1210, 525, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T046b', '4F16', 1161, 611, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T046c', '4F16', 1210, 611, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T049', '4F23', 275, 475, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T050', '4F16', 1282, 499, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T051', '4F23', 300, 475, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T052', '4F16', 1329, 499, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T053', '4F25', 131, 559, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T054', '4F16', 1282, 477, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T055', '4F25', 156, 559, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T056', '4F16', 1329, 477, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T057', '4F25', 65, 534, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T058', '4F16', 1166, 456, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T059', '4F25', 154, 497, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T060', '4F16', 1216, 456, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T061', '4F25', 65, 478, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T062', '4F16', 1166, 435, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T063', '4F25', 65, 455, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T064', '4F16', 1216, 435, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T066', '4F16', 1316, 394, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T067', '4F25', 70, 374, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T068', '4F16', 1316, 372, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T069', '4F25', 109, 374, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T070', '4F16', 1205, 310, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T071', '4F25', 70, 350, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T072', '4F16', 1205, 288, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T073', '4F25', 109, 350, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T074', '4F16', 1331, 290, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T075', '4F25', 211, 325, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T076', '4F16', 1331, 268, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T077', '4F25', 211, 303, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T078', '4F16', 1205, 231, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T079', '4F25', 70, 269, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T080', '4F16', 1292, 221, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T081', '4F25', 109, 269, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T082', '4F16', 1292, 197, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T083', '4F25', 70, 248, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T084', '4F16', 1170, 131, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T085', '4F25', 109, 248, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T086', '4F16', 1170, 66, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T087', '4F25', 211, 234, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T088', '4F16', 1195, 67, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T089', '4F25', 68, 197, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T091', '4F25', 68, 143, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T093', '4F25', 100, 71, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T095', '4F25', 124, 71, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T097', '4F25', 214, 71, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T097a', '4F27', 363, 101, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T099', '4F25', 238, 71, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T101', '4F31', 506, 84, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T103', '4F31', 530, 84, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T105', '4F31', 635, 141, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T107', '4F31', 657, 141, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T109', '4F31', 635, 76, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('4T111', '4F31', 657, 76, 270);

-- 3th floor
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F11-01', '3F11', 69, 1097, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F11-02', '3F11', 152, 1147, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F11-04', '3F11', 150, 1229, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F11-05', '3F11', 125, 1229, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F11-06', '3F11', 69, 1213, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F11-07', '3F11', 69, 1191, 180);

INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-01', '3F18', 1136, 504, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-02', '3F18', 1243, 493, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-03', '3F18', 1309, 493, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-04', '3F18', 1136, 481, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-05', '3F18', 1243, 471, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-06', '3F18', 1309, 471, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-07', '3F18', 1197, 389, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-08', '3F18', 1250, 389, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-09', '3F18', 1301, 389, 0);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-10', '3F18', 1197, 367, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-11', '3F18', 1250, 367, 180);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F18-12', '3F18', 1301, 367, 180);

INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-01', '3F29', 660, 119, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-02', '3F29', 660, 69, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-03', '3F29', 637, 119, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-04', '3F29', 637, 69, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-05', '3F29', 558, 119, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-06', '3F29', 558, 69, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-07', '3F29', 532, 119, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-08', '3F29', 532, 69, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-09', '3F29', 453, 119, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-10', '3F29', 453, 69, 270);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-11', '3F29', 428, 119, 90);
INSERT INTO Desk (Id, SpaceId, x, y, rotation) VALUES ('3F29-12', '3F29', 428, 69, 90);


-- insert data into Placement table-- ============================================================
-- PLACEMENT DATA
-- Rules enforced:
--   - One desk per person at a time
--   - No two people at the same desk at the same time
--   - Indefinite placements block future occupants
--   - No person moves from desk X back to desk X
--   - Persons do not need a desk at all times (gaps allowed)
--   - All dates are first of the month
--
-- Deliberate "musical chairs" swaps (person A vacates a desk
-- the same month person B arrives, while A simultaneously
-- moves to B's vacated or new desk):
--
--   SWAP 1 (Sep 2024): Person 6 vacates 4T041 → moves to 4T045.
--                      Person 10 arrives at 4T041 the same month.
--
--   SWAP 2 (Jan 2025): Person 15 vacates 4T046 → moves to 3F18-01.
--                      Person 4 arrives at 4T046 the same month.
--
--   SWAP 3 (Jul 2025): Person 8 vacates 4T057 → moves to 3F11-05.
--                      Person 2 arrives at 4T057 the same month.
--
--   SWAP 4 (Jan 2026): Person 13 vacates 4T103 → moves to 3F18-05.
--                      Person 25 arrives at 4T103 the same month.
--
--   SWAP 5 (Jan 2027): Person 6 vacates 4T045 → moves to 3F18-03.
--                      Person 10 arrives at 4T045 the same month.
--
-- Fixes applied vs. original:
--   FIX 1: Person 1 at 3F11-01 shortened to end 2024-07-01
--           (was 2027-06-01, conflicting with Person 18 from 2024-08).
--           Person 1 has no desk Aug 2024 – Dec 2024 (gap, allowed).
--           Person 1 assigned 4T002 from 2025-01-01 to 2027-06-01
--           (4T002 is free after Person 17 vacates it 2024-12-01).
--
--   FIX 2: Person 6 at 4T045 ValidTo corrected to 2026-12-01
--           (was 2027-12-01, conflicting with Person 10 from 2027-01).
--           Person 6's move to 3F18-03 brought forward to 2027-01-01.
-- ============================================================


-- PERSON 1
-- 3F11-01 until Jul 2024, then gap, then 4T002 (Jan 2025), then 4T046a (Jul 2027)
-- FIX 1: shortened 3F11-01 to avoid conflict with Person 18 (arrives 2024-08)
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (1, '3F11-01', '2020-01-01', '2024-07-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (1, '4T002',   '2025-01-01', '2027-06-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (1, '4T046a',  '2027-07-01');

-- PERSON 2
-- 3F11-02, then 4T057 (SWAP 3: arrives same month Person 8 vacates)
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (2, '3F11-02', '2020-06-01', '2025-06-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (2, '4T057',   '2025-07-01', '2026-12-01');

-- PERSON 3
-- 4T039, then 3F29-01
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (3, '4T039',   '2021-01-01', '2025-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (3, '3F29-01', '2026-01-01');

-- PERSON 4
-- 4T046a, then 4T046 (SWAP 2: arrives same month Person 15 vacates 4T046), then 3F11-04
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (4, '4T046a',  '2024-03-01', '2024-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (4, '4T046',   '2025-01-01', '2027-06-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (4, '3F11-04', '2027-07-01');

-- PERSON 5
-- 4T053, then 3F29-02
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (5, '4T053',   '2019-08-01', '2025-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (5, '3F29-02', '2026-01-01');

-- PERSON 6
-- 4T041 until Aug 2024, then 4T045 (SWAP 1 out of 4T041, into 4T045)
-- then 3F18-03 from Jan 2027 (SWAP 5 out of 4T045)
-- FIX 2: 4T045 ValidTo corrected to 2026-12-01 (was 2027-12-01)
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (6, '4T041',   '2020-05-01', '2024-08-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (6, '4T045',   '2024-09-01', '2026-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (6, '3F18-03', '2027-01-01');

-- PERSON 7
-- 4T101, then 3F29-03
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (7, '4T101',   '2018-11-01', '2025-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (7, '3F29-03', '2026-01-01');

-- PERSON 8
-- 4T057 until Jun 2025, then 3F11-05 (SWAP 3: vacates 4T057 same month Person 2 arrives)
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (8, '4T057',   '2023-06-01', '2025-06-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (8, '3F11-05', '2025-07-01');

-- PERSON 9
-- 4T003, then 3F29-04
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (9, '4T003',   '2017-04-01', '2025-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (9, '3F29-04', '2026-01-01');

-- PERSON 10
-- 4T041 (SWAP 1: arrives same month Person 6 vacates), then 4T045 (SWAP 5: arrives same month Person 6 vacates 4T045), then 3F11-06
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (10, '4T041',   '2024-09-01', '2026-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (10, '4T045',   '2027-01-01', '2027-01-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (10, '3F11-06', '2027-02-01');

-- PERSON 11
-- 4T004, then 3F18-04
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (11, '4T004',   '2016-02-01', '2025-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (11, '3F18-04', '2026-01-01');

-- PERSON 12
-- 4T043, then 4T059, then 3F11-07
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (12, '4T043',   '2020-01-01', '2025-03-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (12, '4T059',   '2025-04-01', '2028-01-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (12, '3F11-07', '2028-02-01');

-- PERSON 13
-- 4T103 until Dec 2025, then 3F18-05 (SWAP 4: vacates 4T103 same month Person 25 arrives)
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (13, '4T103',   '2015-09-01', '2025-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (13, '3F18-05', '2026-01-01');

-- PERSON 14
-- 3F18-01, then 4T059, then 4T043
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (14, '3F18-01', '2020-01-01', '2023-09-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (14, '4T059',   '2023-10-01', '2025-03-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (14, '4T043',   '2025-04-01');

-- PERSON 15
-- 4T046 until Dec 2024, then 3F18-01 (SWAP 2: vacates 4T046 same month Person 4 arrives)
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (15, '4T046',   '2022-07-01', '2024-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (15, '3F18-01', '2025-01-01');

-- PERSON 16
-- 4T001, then 3F29-05
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (16, '4T001',   '2023-02-01', '2026-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (16, '3F29-05', '2027-01-01');

-- PERSON 17
-- 4T002 until Dec 2024, then 3F18-06
-- Note: 4T002 is then free from Jan 2025, used by Person 1 (FIX 1)
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (17, '4T002',   '2022-09-01', '2024-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (17, '3F18-06', '2025-01-01');

-- PERSON 18
-- 3F11-01 from Aug 2024 (no conflict: Person 1 vacated Jul 2024), then 4T057
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (18, '3F11-01', '2024-08-01', '2026-12-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (18, '4T057',   '2027-01-01');

-- PERSON 19
-- 4T046a, then gap Jul 2027 (no desk), then 3F18-02
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES (19, '4T046a',  '2026-04-01', '2027-06-01');
INSERT INTO Placement (PersonId, DeskId, ValidFrom)          VALUES (19, '3F18-02', '2027-08-01');

-- PERSON 20 (Sarah Jenkins)
INSERT INTO Placement (PersonId, DeskId, ValidFrom)
SELECT Id, '4T005', '2026-01-01' FROM Person WHERE Fullname = 'Sarah Jenkins';

-- PERSON 21 (Marcus Thorne)
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo)
SELECT Id, '3F29-06', '2025-06-01', '2026-03-01' FROM Person WHERE Fullname = 'Marcus Thorne';
INSERT INTO Placement (PersonId, DeskId, ValidFrom)
SELECT Id, '4T006', '2026-04-01' FROM Person WHERE Fullname = 'Marcus Thorne';

-- PERSON 22 (Elena Rodriguez)
INSERT INTO Placement (PersonId, DeskId, ValidFrom)
SELECT Id, '3F11-03', '2024-11-01' FROM Person WHERE Fullname = 'Elena Rodriguez';

-- PERSON 23 (David Baxter)
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo)
SELECT Id, '4T007', '2025-08-01', '2026-12-01' FROM Person WHERE Fullname = 'David Baxter';

-- PERSON 24 (Riley Cooper)
INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo)
SELECT Id, '3F18-07', '2025-01-01', '2026-05-01' FROM Person WHERE Fullname = 'Riley Cooper';
INSERT INTO Placement (PersonId, DeskId, ValidFrom)
SELECT Id, '4T008', '2026-06-01' FROM Person WHERE Fullname = 'Riley Cooper';

-- PERSON 25 (Samira Haddad)
-- SWAP 4: arrives at 4T103 same month Person 13 vacates it
INSERT INTO Placement (PersonId, DeskId, ValidFrom)
SELECT Id, '4T103', '2026-01-01' FROM Person WHERE Fullname = 'Samira Haddad';


-- insert data into users table
insert into users (email, password_hash) values ('majkj@itu.dk', '$2a$12$REnxATFR4AKFpP/LpX4q0OEdJ4.H5lV8nS5fr80fPLv/9ODaF5zBC');
insert into users (email, password_hash) values ('palh@itu.dk', '$2a$12$FW6ritJce5judX.X.lc3HO2oUrCAVbTIIiQEgBokapXOiKF5qsxsq');


--- QUERIES ---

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

-- insert color values into department table
/* update department set color = ('#529551') where departmentname = 'Data Science';
update department set color = ('#b31682') where departmentname = 'Data System and Robotics';
update department set color = ('#dd7711') where departmentname = 'Digitalization, Democracy and Governance';
update department set color = ('#27d5a3') where departmentname = 'Digital Business Innovation';
update department set color = ('#2255cc') where departmentname = 'Human-Computer Interaction (HCI) and Design';
update department set color = ('#faca15') where departmentname = 'Play, Culture and AI';
update department set color = ('#cc4154') where departmentname = 'Software Engineering';
update department set color = ('#e673c1') where departmentname = 'Technologies in Practice';
update department set color = ('#bb7ef0') where departmentname = 'Theoretical Computer Science';
 */
-- query for desk and department data
select d.id, de.color, d.x, d.y, d.rotation
from desk d 
left join space s on d.spaceid = s.id 
join department de on s.department = de.departmentname;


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
