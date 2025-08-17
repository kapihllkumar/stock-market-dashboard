import { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import CompanyList from './components/CompanyList'
import StockChart from './components/StockChart'
import StockInfo from './components/StockInfo'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'

function App() {
  const [selectedCompany, setSelectedCompany] = useState(null)

  return (
    <Container fluid className="mt-3">
      <Row>
        <Col md={3} className="sidebar">
          <h2>Companies</h2>
          <CompanyList onCompanySelect={setSelectedCompany} />
        </Col>
        <Col md={9}>
          <Row className="mb-3">
            <Col>
              <StockInfo symbol={selectedCompany} />
            </Col>
          </Row>
          <Row>
            <Col>
              <StockChart symbol={selectedCompany} />
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  )
}

export default App