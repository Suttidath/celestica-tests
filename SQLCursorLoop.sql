BEGIN
    DECLARE @tbCustomers TABLE (CustomerId INT, CustomerName VARCHAR(50), City VARCHAR(50))

    INSERT INTO @tbCustomers (CustomerId, CustomerName, City) VALUES(1, 'Alfreds Futterkiste', 'Berlin');
    INSERT INTO @tbCustomers (CustomerId, CustomerName, City) VALUES(2, 'Around the Horn', 'London');
    INSERT INTO @tbCustomers (CustomerId, CustomerName, City) VALUES(3, 'Blondel père et fils', 'Strasbourg');
    INSERT INTO @tbCustomers (CustomerId, CustomerName, City) VALUES(4, 'Consolidated Holdings', 'London');
    INSERT INTO @tbCustomers (CustomerId, CustomerName, City) VALUES(5, 'Eastern Connection', 'London');
    INSERT INTO @tbCustomers (CustomerId, CustomerName, City) VALUES(6, 'Paris spécialités', 'Paris');

    DECLARE @CustomerName VARCHAR(50)
    DECLARE @City VARCHAR(50)

    DECLARE customer_cursor CURSOR FOR
        SELECT CustomerName, City FROM @tbCustomers

    OPEN customer_cursor

    FETCH NEXT FROM customer_cursor INTO @CustomerName, @City

    WHILE @@FETCH_STATUS = 0
    BEGIN
        PRINT 'CustomerName: ' + @CustomerName + ', City: ' + @City

        FETCH NEXT FROM customer_cursor INTO @CustomerName, @City
    END

    CLOSE customer_cursor
    DEALLOCATE customer_cursor
END