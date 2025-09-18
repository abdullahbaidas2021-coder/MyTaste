const express = require('express');
const mysql = require('mysql');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(__dirname + '/public'));



const dbConn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'my_taste'
});

dbConn.connect((err) => {
    if (err) throw err;
    console.log("Database is connected")

});


app.get('/data/categories', (req, res) => {
    let sqlQuery = `SELECT * FROM categories`;
    dbConn.query(sqlQuery, (err, results) => {
        if (err) throw err;
        res.send(results)

    });
});



app.post("/data/categories", (req, res) => {
    data = req.body;
    
      if(!data||!data.CategoryName)	
      res.send({message:"invalid names"})
      try {
        let sqlQuery = `INSERT INTO categories (CategoryName) VALUES ("${data.CategoryName}")`;
    dbConn.query(sqlQuery, (error, results) => {
       if(error) throw error; 
      
       
      if (results.affectedRows>0) {
        return res.send({message:"Category has been added"})
      }
      
else{
    return res.send({message:"Category has been failed to add"})

}
    })
      } catch (error) {
      return  res.send({message:"error database"})
      }
})
     
  
  

app.get('/data/categories/:id', (req, res) => {
	const id=req.params.id;
if(!id) 
{	
    res.send({message: "invald data"})
}
try {
    let sqlQuery = `SELECT * FROM categories WHERE CategoryID =${id} `;
    dbConn.query(sqlQuery, (error, results) => {
        if(error) throw error;
       { 
  }
  if (results.length>0) {
    return res.send(results[0])
  }
  else{
    return res.send({message:"Unable to make search"})
  }
})
}
    
 catch (error) {
    console.log(error);
    return res.send({message:"Error database"})
}
  
  });

  app.put('/data/categories/:id', async (req, res) => {
    const id = req.params.id;
    const data = req.body;

    try {
        if (!data || !data.CategoryName) {
            return res.send({ message: "Invalid input" });
        }

        let sqlQuery = `UPDATE categories SET CategoryName = "${data.CategoryName}" WHERE CategoryID = ${id}`;
        dbConn.query(sqlQuery, [data.CategoryName, id], (error, results) => {
            if (error) {
                console.error("Database error:", error);
                return res.status(500).send({ message: "Database error" });
            }

            if (results.affectedRows > 0) {
                return res.send({ message: "Category updated successfully" });
            } else {
                return res.status(404).send({ message: "Category update failed" });
            }
        });
    } catch (error) {
        console.error("Unexpected error:", error);
        return res.send({ message: "Unexpected server error" });
    }
});


app.delete('/data/categories/:id', (req, res) => {
	id=req.params.id;
if(id) 

{	
  let sqlQuery = `DELETE FROM categories WHERE CategoryID =${id}`;
  dbConn.query(sqlQuery, (error, results, fields) => {
      if(error) throw error;
      if (results.affectedRows>0) {
        return res.send({message:"Deleted is successful"})
      }
      else
{
   return res.send({message:"Deleted is failed"})

}

})
}
  });

  app.get('/data/menuitems', (req, res) => {
    let sqlQuery = `SELECT * FROM menuitems`;
    dbConn.query(sqlQuery, (err, results) => {
        if (err) throw err;
        res.send(results)

    });
});


app.post("/data/menuitems", (req, res) => {
    data = req.body;
    
    if(!data || !data.ItemName || !data.Price || !data.CategoryID) {
      return res.send({message: "invalid names"});
    }
      try {
        let sqlQuery = `INSERT INTO menuitems (ItemName,Price,CategoryID) VALUES ("${data.ItemName}",${data.Price}, ${data.CategoryID})`;
    dbConn.query(sqlQuery, (error, results) => {
       if(error) throw error; 
      
       
      if (results.affectedRows>0) {
        return res.send({message:"Item has been added"})
      }
      
else{
    return res.send({message:"Item has been failed to add"})

}
    })
      } catch (error) {
      return  res.send({message:"error database"})
      }
})
     

app.get('/data/menuitems/:id', (req, res) => {
	const id=req.params.id;
if(!id) 
{	
    res.send({message: "invald data"})
}
try {
    let sqlQuery = `SELECT * FROM menuitems WHERE ItemID =${id} `;
    dbConn.query(sqlQuery, (error, results) => {
        if(error) throw error;
       { 
  }
  if (results.length>0) {
    return res.send(results[0])
  }
  else{
    return res.send({message:"Unable to make search"})
  }
})
}
    
 catch (error) {
    console.log(error);
    return res.send({message:"Error database"})
}
  
  });

  

  app.put('/data/menuitems/:id', (req, res) => {
    const id = req.params.id;
    const data = req.body;

    try {
        if (!data || !data.ItemName || !data.Price || !data.CategoryID) {
            return res.send({ message: "Invalid input" });
        }

        let sqlQuery = `UPDATE menuitems SET ItemName = "${data.ItemName}", Price = ${data.Price}, CategoryID = ${data.CategoryID} WHERE ItemID = ${id}`;
        dbConn.query(sqlQuery, (error, results) => {
            if (error) {
                throw error; 
            }

            if (results.affectedRows > 0) {
                return res.send({ message: "Menu item updated successfully" });
            } else {
                return res.send({ message: "Menu item update failed" });
            }
        });
    } catch (error) {
        console.error("Unexpected error:", error);
        return res.send({ message: "Unexpected server error" });
    }
});

app.delete('/data/menuitems/:id', (req, res) => {
	id=req.params.id;
if(id) 

{	
  let sqlQuery = `DELETE FROM menuitems WHERE ItemID =${id}`;
  dbConn.query(sqlQuery, (error, results, fields) => {
      if(error) throw error;
      if (results.affectedRows>0) {
        return res.send({message:"Deleted is successful"})
      }
      else
{
   return res.send({message:"Deleted is failed"})

}

})
}
  });

  app.get('/data/orders', (req, res) => {
    let sqlQuery = `SELECT * FROM orders`;
    dbConn.query(sqlQuery, (err, results) => {
        if (err) throw err;
        res.send(results)

    });
});


app.post("/data/orders", (req, res) => {
    data = req.body;
    
    if(!data || !data.CustomerName || !data.ItemID || !data.Quantity || !data.Total) {
      return res.send({message: "invalid names"});
    }
      try {
        let sqlQuery = `INSERT INTO orders (CustomerName,ItemID,Quantity,Total) VALUES ("${data.CustomerName}",${data.ItemID}, ${data.Quantity}, ${data.Total})`;
    dbConn.query(sqlQuery, (error, results) => {
       if(error) throw error; 
      
       
      if (results.affectedRows>0) {
        return res.send({message:"Order has been added"})
      }
      
else{
    return res.send({message:"Order has been failed to add"})

}
    })
      } catch (error) {
      return  res.send({message:"error database"})
      }
})
     
  
  

app.get('/data/orders/:id', (req, res) => {
	const id=req.params.id;
if(!id) 
{	
    res.send({message: "invald data"})
}
try {
    let sqlQuery = `SELECT * FROM orders WHERE OrderID =${id} `;
    dbConn.query(sqlQuery, (error, results) => {
        if(error) throw error;
       { 
  }
  if (results.length>0) {
    return res.send(results[0])
  }
  else{
    return res.send({message:"Unable to make search"})
  }
})
}
    
 catch (error) {
    console.log(error);
    return res.send({message:"Error database"})
}
  
  });



  app.put('/data/orders/:id', (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;

        if (!data || !data.CustomerName || !data.ItemID || !data.Quantity || !data.Total) {
            return res.send({ message: "Invalid input" });
        }

        let sqlQuery = `UPDATE orders SET CustomerName = "${data.CustomerName}", ItemID = ${data.ItemID}, Quantity = ${data.Quantity}, Total = ${data.Total} WHERE OrderID = ${id}`;
        dbConn.query(sqlQuery, (error, results) => {
            if (error) throw error;

            if (results.affectedRows > 0) {
                return res.send({ message: "Order updated successfully" });
            } else {
                return res.send({ message: "Order update failed" });
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).send({ message: "Server error" });
    }
});


app.delete('/data/orders/:id', (req, res) => {
	id=req.params.id;
if(id) 

{	
  let sqlQuery = `DELETE FROM orders WHERE OrderID =${id}`;
  dbConn.query(sqlQuery, (error, results, fields) => {
      if(error) throw error;
      if (results.affectedRows>0) {
        return res.send({message:"Deleted is successful"})
      }
      else
{
   return res.send({message:"Deleted is failed"})

}

})
}
  });

  

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server is running on port ${PORT}. To close press ctrl + c`));
