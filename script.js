body {
  font-family: Arial, sans-serif;
  text-align: center;
  background-color: #262626;
  margin: 0;
}

h1 {
  margin: 20px 0;
  color : white
}

input, select {
  padding: 8px;
  margin: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

#movies {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 20px;
}

.card {
  background: white;
  width: 180px;
  margin: 10px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  transition: 0.2s;
}

.card:hover {
  transform: scale(1.05);
}

.card img {
  width: 100%;
  height: 220px;
  border-radius: 5px;
}

.card h3 {
  font-size: 16px;
  margin: 8px 0;
}

.card p {
  color: gray;
  font-size: 14px;
}
