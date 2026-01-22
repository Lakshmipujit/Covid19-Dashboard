import {useState, useEffect, useMemo} from 'react'
import {useParams} from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from 'recharts'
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

const StateDetails = () => {
  const {stateCode} = useParams()
  const [stateData, setStateData] = useState(null)
  const [timelineData, setTimelineData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [timelineLoading, setTimelineLoading] = useState(true)
  const [selectedCaseType, setSelectedCaseType] = useState('confirmed')

  const stateName =
    statesList.find(s => s.state_code === stateCode)?.state_name || ''

  useEffect(() => {
    const fetchStateData = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          'https://apis.ccbp.in/covid19-state-wise-data',
        )
        const data = await response.json()
        setStateData(data[stateCode] || null)
      } catch (error) {
        console.error('Error fetching state data:', error)
      } finally {
        setLoading(false)
      }
    }

    const fetchTimelineData = async () => {
      try {
        setTimelineLoading(true)
        const response = await fetch(
          `https://apis.ccbp.in/covid19-timelines-data/${stateCode}`,
        )
        const data = await response.json()
        setTimelineData(data[stateCode] || null)
      } catch (error) {
        console.error('Error fetching timeline data:', error)
      } finally {
        setTimelineLoading(false)
      }
    }

    if (stateCode) {
      fetchStateData()
      fetchTimelineData()
    }
  }, [stateCode])

  const stateStats = useMemo(() => {
    if (!stateData)
      return {confirmed: 0, active: 0, recovered: 0, deceased: 0, tested: 0}
    const confirmed = stateData.total?.confirmed || 0
    const recovered = stateData.total?.recovered || 0
    const deceased = stateData.total?.deceased || 0
    const tested = stateData.total?.tested || 0
    const active = confirmed - (recovered + deceased)
    return {confirmed, active, recovered, deceased, tested}
  }, [stateData])

  const topDistricts = useMemo(() => {
    if (!stateData?.districts) return []
    const districts = Object.entries(stateData.districts).map(
      ([name, data]) => {
        const confirmed = data.total?.confirmed || 0
        const recovered = data.total?.recovered || 0
        const deceased = data.total?.deceased || 0
        const active = confirmed - (recovered + deceased)
        return {name, confirmed, active, recovered, deceased}
      },
    )
    return districts
      .sort((a, b) => b[selectedCaseType] - a[selectedCaseType])
      .slice(0, 5)
  }, [stateData, selectedCaseType])

  const barChartData = useMemo(() => {
    if (!timelineData?.dates) return []
    const dates = Object.keys(timelineData.dates).slice(-10)
    return dates.map(date => {
      const dayData = timelineData.dates[date] || {}
      return {
        date: new Date(date).toLocaleDateString('en-IN', {
          month: 'short',
          day: 'numeric',
        }),
        confirmed: dayData.total?.confirmed || 0,
        recovered: dayData.total?.recovered || 0,
        deceased: dayData.total?.deceased || 0,
        tested: dayData.total?.tested || 0,
        active:
          (dayData.total?.confirmed || 0) -
          ((dayData.total?.recovered || 0) + (dayData.total?.deceased || 0)),
      }
    })
  }, [timelineData])

  const lineChartData = useMemo(() => {
    if (!timelineData?.dates) return []
    const dates = Object.keys(timelineData.dates)
    return dates.map(date => {
      const dayData = timelineData.dates[date] || {}
      const confirmedDelta = dayData.delta?.confirmed || 0
      const recoveredDelta = dayData.delta?.recovered || 0
      const deceasedDelta = dayData.delta?.deceased || 0
      const testedDelta = dayData.delta?.tested || 0
      const activeDelta = confirmedDelta - (recoveredDelta + deceasedDelta)
      return {
        date: new Date(date).toLocaleDateString('en-IN', {
          month: 'short',
          day: 'numeric',
        }),
        confirmed: confirmedDelta,
        active: activeDelta,
        recovered: recoveredDelta,
        deceased: deceasedDelta,
        tested: testedDelta,
      }
    })
  }, [timelineData])

  if (loading) {
    return <Loader testid="stateDetailsLoader" />
  }

  return (
    <div className="state-details-container">
      <div className="state-details-content">
        <div className="state-header">
          {/* Single H1 for state name */}
          <h1 className="state-name">{stateName}</h1>

          {/* Confirmed count as a paragraph (separate element) so tests find paragraph elements for counts */}
          <p className="state-confirmed-count">
            {String(stateStats.confirmed)}
          </p>

          {stateData?.meta?.last_updated && (
            <p className="last-updated">
              Last updated on{' '}
              {new Date(stateData.meta.last_updated).toLocaleDateString(
                'en-IN',
                {month: 'long', day: 'numeric', year: 'numeric'},
              )}
            </p>
          )}

          {/* Tested should be P elements as tests expect */}
          <p className="tested-info">
            <p className="tested-label">Tested</p>
            <p className="tested-count">{String(stateStats.tested)}</p>
          </p>
        </div>

        <div className="stats-grid">
          {/* Place testid only on the Counter (unique per page) */}
          <Counter
            type="confirmed"
            count={stateStats.confirmed}
            label="Confirmed"
            onClick={() => setSelectedCaseType('confirmed')}
            isActive={selectedCaseType === 'confirmed'}
            testid="stateSpecificConfirmedCasesContainer"
            imgAlt="state specific confirmed cases pic"
          />
          <Counter
            type="active"
            count={stateStats.active}
            label="Active"
            onClick={() => setSelectedCaseType('active')}
            isActive={selectedCaseType === 'active'}
            testid="stateSpecificActiveCasesContainer"
            imgAlt="state specific active cases pic"
          />
          <Counter
            type="recovered"
            count={stateStats.recovered}
            label="Recovered"
            onClick={() => setSelectedCaseType('recovered')}
            isActive={selectedCaseType === 'recovered'}
            testid="stateSpecificRecoveredCasesContainer"
            imgAlt="state specific recovered cases pic"
          />
          <Counter
            type="deceased"
            count={stateStats.deceased}
            label="Deceased"
            onClick={() => setSelectedCaseType('deceased')}
            isActive={selectedCaseType === 'deceased'}
            testid="stateSpecificDeceasedCasesContainer"
            imgAlt="state specific deceased cases pic"
          />
        </div>

        <div className="top-districts-section">
          <h1 className="section-title">Top Districts</h1>
          <ul className="districts-list" testid="topDistrictsUnorderedList">
            {topDistricts.map(district => (
              <li key={district.name} className="district-item">
                <span className="district-count">
                  {String(district[selectedCaseType])}
                </span>
                <span className="district-name">{district.name}</span>
              </li>
            ))}
          </ul>
        </div>

        {timelineLoading ? (
          <Loader testid="timelinesDataLoader" />
        ) : (
          <>
            <div className="chart-section">
              <h2 className="section-title">Daily Spread Trends</h2>
              <div className="bar-chart-container" testid="barChartContainer">
                <BarChart width={800} height={400} data={barChartData}>
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey={selectedCaseType}
                    fill={`hsl(var(--${selectedCaseType}))`}
                  />
                </BarChart>
              </div>
            </div>

            <div className="chart-section" testid="lineChartsContainer">
              <h2 className="section-title">Daily Data</h2>
              <div className="line-charts-grid">
                <div className="line-chart-item">
                  <h3 className="chart-title">Confirmed</h3>
                  <LineChart width={400} height={250} data={lineChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="confirmed"
                      stroke="hsl(var(--confirmed))"
                    />
                  </LineChart>
                </div>

                <div className="line-chart-item">
                  <h3 className="chart-title">Active</h3>
                  <LineChart width={400} height={250} data={lineChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="active"
                      stroke="hsl(var(--active))"
                    />
                  </LineChart>
                </div>

                <div className="line-chart-item">
                  <h3 className="chart-title">Recovered</h3>
                  <LineChart width={400} height={250} data={lineChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="recovered"
                      stroke="hsl(var(--recovered))"
                    />
                  </LineChart>
                </div>

                <div className="line-chart-item">
                  <h3 className="chart-title">Deceased</h3>
                  <LineChart width={400} height={250} data={lineChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="deceased"
                      stroke="hsl(var(--deceased))"
                    />
                  </LineChart>
                </div>

                <div className="line-chart-item">
                  <h3 className="chart-title">Tested</h3>
                  <LineChart width={400} height={250} data={lineChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="tested"
                      stroke="hsl(var(--primary))"
                    />
                  </LineChart>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default StateDetails
