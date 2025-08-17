# Stock Market Dashboard

## Development Approach
I followed a structured, component-based approach to build this stock market dashboard. The project was divided into two main parts: **backend API development** and **frontend implementation**.  

- **Backend:** Designed a RESTful API using FastAPI to fetch real-time stock data from Yahoo Finance.  
- **Frontend:** Built with React using Vite for faster development, focusing on reusable components. Implemented a container-presentation pattern to separate data logic from UI components.  
- **Process:** Followed an iterative approach where each feature (company listing, stock chart, company info) was implemented and tested independently before integration.  

## Technologies Used

### Backend
- Python with FastAPI framework  
- SQLite for data persistence  
- `yfinance` library for stock data  
- SQLAlchemy as ORM  
- Uvicorn as ASGI server  

### Frontend
- React.js with Vite  
- Chart.js for data visualization  
- React-Bootstrap for UI components  
- Axios for API communication  

### DevOps
- Docker for containerization  
- Docker Compose for multi-container orchestration  

## Challenges Encountered

- **Data Consistency:** Ensuring consistent data formats between the Yahoo Finance API and the application required careful data transformation.  
- **Real-time Updates:** Implementing near real-time data updates without overwhelming the API rate limits was challenging.  
- **CORS Configuration:** Setting up proper CORS policies between frontend and backend required several iterations.  
- **Chart Responsiveness:** Making stock charts fully responsive across devices required custom CSS adjustments.  
- **Error Handling:** Implementing robust error handling for API failures and missing data scenarios required careful design.  
- **Vite Configuration:** Transitioning from `create-react-app` to Vite introduced module resolution issues that needed troubleshooting.  

## Outcome
The application successfully addresses these challenges through:  
- Careful **architecture design**  
- Proper **error boundaries**  
- A fully **responsive UI**  

The result is a **performant, user-friendly stock market dashboard** that provides valuable financial data visualization.  
