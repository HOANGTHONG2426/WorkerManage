CREATE DATABASE WorkerDB;
GO

USE WorkerDB;
GO

CREATE TABLE Workers (
    WorkerID INT IDENTITY(1,1) PRIMARY KEY,   -- Auto-increment Id
    Name NVARCHAR(100) NOT NULL,              -- Worker name
    Age INT CHECK (Age >= 18 AND Age <= 60),  -- Valid age range (18–60)
    Salary DECIMAL(18,2) CHECK (Salary >= 0)  -- Salary must be non-negative
);
GO

-- Insert sample data
INSERT INTO Workers (Name, Age, Salary) VALUES
(N'John Smith', 25, 8000.00),
(N'Linda Johnson', 30, 9500.00),
(N'Michael Brown', 40, 12000.00);
GO

-- View data
SELECT * FROM Workers;
