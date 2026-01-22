import {useState, useEffect, useMemo} from 'react'
import {Link} from 'react-router-dom'
import {BsSearch} from 'react-icons/bs'
import {BiChevronRightSquare} from 'react-icons/bi'
import {FcGenericSortingAsc, FcGenericSortingDesc} from 'react-icons/fc'
import Counter from '../Counter'
import Loader from '../Loader'
import './index.css'

const statesList = [
  {state_code: 'AN', state_name: 'Andaman and Nicobar Islands'},
  {state_code: 'AP', state_name: 'Andhra Pradesh'},
  {state_code: 'AR', state_name: 'Arunachal Pradesh'},
  {state_code: 'AS', state_name: 'Assam'},
  {state_code: 'BR', state_name: 'Bihar'},
  {state_code: 'CH', state_name: 'Chandigarh'},
  {state_code: 'CT', state_name: 'Chhattisgarh'},
  {state_code: 'DN', state_name: 'Dadra and Nagar Haveli and Daman and Diu'},
  {state_code: 'DL', state_name: 'Delhi'},
  {state_code: 'GA', state_name: 'Goa'},
  {state_code: 'GJ', state_name: 'Gujarat'},
  {state_code: 'HR', state_name: 'Haryana'},
  {state_code: 'HP', state_name: 'Himachal Pradesh'},
  {state_code: 'JK', state_name: 'Jammu and Kashmir'},
  {state_code: 'JH', state_name: 'Jharkhand'},
  {state_code: 'KA', state_name: 'Karnataka'},
  {state_code: 'KL', state_name: 'Kerala'},
  {state_code: 'LA', state_name: 'Ladakh'},
  {state_code: 'LD', state_name: 'Lakshadweep'},
  {state_code: 'MP', state_name: 'Madhya Pradesh'},
  {state_code: 'MH', state_name: 'Maharashtra'},
  {state_code: 'MN', state_name: 'Manipur'},
  {state_code: 'ML', state_name: 'Meghalaya'},
  {state_code: 'MZ', state_name: 'Mizoram'},
  {state_code: 'NL', state_name: 'Nagaland'},
  {state_code: 'OR', state_name: 'Odisha'},
  {state_code: 'PY', state_name: 'Puducherry'},
  {state_code: 'PB', state_name: 'Punjab'},
  {state_code: 'RJ', state_name: 'Rajasthan'},
  {state_code: 'SK', state_name: 'Sikkim'},
  {state_code: 'TN', state_name: 'Tamil Nadu'},
  {state_code: 'TG', state_name: 'Telangana'},
  {state_code: 'TR', state_name: 'Tripura'},
  {state_code: 'UP', state_name: 'Uttar Pradesh'},
  {state_code: 'UT', state_name: 'Uttarakhand'},
  {state_code: 'WB', state_name: 'West Bengal'},
]

const Home = () => {
  const [stateWiseData, setStateWiseData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('asc')

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          'https://apis.ccbp.in/covid19-state-wise-data',
        )
        const data = await response.json()
        setStateWiseData(data)
      } catch (error) {
        console.error('Error fetching state-wise data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const nationalStats = useMemo(() => {
    if (!stateWiseData)
      return {confirmed: 0, active: 0, recovered: 0, deceased: 0}

    let confirmed = 0
    let recovered = 0
    let deceased = 0

    Object.keys(stateWiseData).forEach(stateCode => {
      const state = stateWiseData[stateCode] || {}
      confirmed += state.total?.confirmed || 0
      recovered += state.total?.recovered || 0
      deceased += state.total?.deceased || 0
    })

    const active = confirmed - (recovered + deceased)

    return {confirmed, active, recovered, deceased}
  }, [stateWiseData])

  const statesSummary = useMemo(() => {
    if (!stateWiseData) return []

    const summary = statesList
      .map(state => {
        const data = stateWiseData[state.state_code] || {}
        const confirmed = data.total?.confirmed || 0
        const recovered = data.total?.recovered || 0
        const deceased = data.total?.deceased || 0
        const active = confirmed - (recovered + deceased)
        const population = data.meta?.population || 0

        return {
          stateName: state.state_name,
          stateCode: state.state_code,
          confirmed,
          active,
          recovered,
          deceased,
          population,
        }
      })
      .filter(Boolean)

    return summary.sort((a, b) => {
      if (sortOrder === 'asc') return a.stateName.localeCompare(b.stateName)
      return b.stateName.localeCompare(a.stateName)
    })
  }, [stateWiseData, sortOrder])

  const filteredStates = useMemo(() => {
    if (!searchQuery.trim()) return statesSummary
    return statesSummary.filter(state =>
      state.stateName.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [statesSummary, searchQuery])

  if (loading) {
    return <Loader testid="homeRouteLoader" />
  }

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="search-section">
          <div className="search-box">
            <BsSearch className="search-icon" testid="searchIcon" />
            <input
              type="search"
              placeholder="Search state or UT..."
              value={searchQuery}
              testid="searchInput"
              onChange={e => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <ul
            className="search-results"
            testid="searchResultsUnorderedList"
            style={{
              display:
                searchQuery && filteredStates.length > 0 ? 'block' : 'none',
            }}
          >
            {filteredStates.map(state => (
              <li key={state.stateCode} className="search-result-item">
                <Link
                  to={`/state/${state.stateCode}`}
                  className="search-result-link"
                  testid={`searchResultLink-${state.stateCode}`}
                >
                  {/* render name and code as plain text nodes so text matchers find them */}
                  <span
                    className="search-result-name"
                    testid={`searchResultName-${state.stateCode}`}
                  >
                    {state.stateName}
                  </span>
                  <span
                    className="search-result-code"
                    testid={`searchResultCode-${state.stateCode}`}
                  >
                    {state.stateCode}
                  </span>
                  <BiChevronRightSquare
                    className="search-result-arrow"
                    testid={`searchResultArrow-${state.stateCode}`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Country-wide counters - testid only on the Counter components (unique per page) */}
        <ul className="countrywide-list" testid="countryWideUnorderedList">
          <li>
            <Counter
              type="confirmed"
              count={nationalStats.confirmed}
              label="Confirmed"
              testid="countryWideConfirmedCases"
              imgAlt="country wide confirmed cases pic"
              isRaw
            />
          </li>
          <li>
            <Counter
              type="active"
              count={nationalStats.active}
              label="Active"
              testid="countryWideActiveCases"
              imgAlt="country wide active cases pic"
            />
          </li>
          <li>
            <Counter
              type="recovered"
              count={nationalStats.recovered}
              label="Recovered"
              testid="countryWideRecoveredCases"
              imgAlt="country wide recovered cases pic"
            />
          </li>
          <li>
            <Counter
              type="deceased"
              count={nationalStats.deceased}
              label="Deceased"
              testid="countryWideDeceasedCases"
              imgAlt="country wide deceased cases pic"
            />
          </li>
        </ul>

        <div className="table-container">
          <div className="table-wrapper" testid="stateWiseCovidDataTable">
            <div
              className="states-table-header"
              testid="stateWiseCovidDataTableHeader"
            >
              <div className="table-header-row">
                <div className="table-header-cell state-name-header">
                  <span className="header-text">States/UT</span>
                  <div className="sort-buttons" testid="sortButtonsContainer">
                    <button
                      type="button"
                      testid="ascendingSort"
                      aria-label="Sort ascending"
                      onClick={() => setSortOrder('asc')}
                    >
                      <FcGenericSortingAsc
                        className="sort-icon"
                        testid="ascendingIcon"
                      />
                    </button>
                    <button
                      type="button"
                      testid="descendingSort"
                      aria-label="Sort descending"
                      onClick={() => setSortOrder('desc')}
                    >
                      <FcGenericSortingDesc
                        className="sort-icon"
                        testid="descendingIcon"
                      />
                    </button>
                  </div>
                </div>
                <div className="table-header-cell text-right">
                  <p>Confirmed</p>
                </div>
                <div className="table-header-cell text-right">
                  <p>Active</p>
                </div>
                <div className="table-header-cell text-right">
                  <p>Recovered</p>
                </div>
                <div className="table-header-cell text-right">
                  <p>Deceased</p>
                </div>
                <div className="table-header-cell text-right">
                  <p>Population</p>
                </div>
              </div>
            </div>

            <ul
              className="states-table-body"
              testid="stateWiseCovidDataTableBody"
            >
              {filteredStates.map(state => (
                <li key={state.stateCode} className="table-row">
                  <Link
                    to={`/state/${state.stateCode}`}
                    className="table-cell state-name-cell"
                  >
                    {state.stateName}
                  </Link>
                  <div className="table-cell text-right text-confirmed">
                    {String(state.confirmed)}
                  </div>
                  <div className="table-cell text-right text-active">
                    {String(state.active)}
                  </div>
                  <div className="table-cell text-right text-recovered">
                    {String(state.recovered)}
                  </div>
                  <div className="table-cell text-right text-deceased">
                    {String(state.deceased)}
                  </div>
                  <div className="table-cell text-right">
                    {String(state.population)}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
