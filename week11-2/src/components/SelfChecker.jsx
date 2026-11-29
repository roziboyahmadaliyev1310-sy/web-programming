import { useState } from 'react'

function SelfChecker({
  taskId,
  appSource = '',
  notificationSource = '',
  productCardSource = '',
  courseBoardSource = '',
  gallerySource = '',
}) {
  const [results, setResults] = useState(null)

  function runChecks() {
    const surface = document.querySelector('.task-panel')
    if (!surface) {
      setResults([
        {
          label: 'The current task panel is rendered',
          status: 'needs-attention',
        },
      ])
      return
    }

    let checks = []

    if (taskId === 'task-1') {
      const cardCount = surface.querySelectorAll('.student-card').length
      const hasSampleLabel = Boolean(
        surface.querySelector('.sample-badge')?.textContent?.includes('Sample data'),
      )
      const expectedStudentIds = ['202539434', '202539568', '202439457']
      const renderedStudentDetails = [
        ...surface.querySelectorAll('.student-details dd'),
      ].map((detail) => detail.textContent.trim())

      checks = [
        {
          label: 'The configured student ID is present as a StudentProfileCard prop',
          status: appSource.includes('studentId="202539434"')
            ? 'passed'
            : 'needs-attention',
        },
        {
          label: 'StudentProfileCard is imported and rendered by App.jsx',
          status:
            appSource.includes(
              "import StudentProfileCard from './components/StudentProfileCard.jsx'",
            ) && appSource.includes('<StudentProfileCard')
              ? 'passed'
              : 'needs-attention',
        },
        {
          label: 'All three provided student IDs render and the sample is labeled',
          status:
            cardCount === 3 &&
            hasSampleLabel &&
            expectedStudentIds.every((id) => renderedStudentDetails.includes(id))
              ? 'passed'
              : 'needs-attention',
        },
      ]
    }

    if (taskId === 'task-4') {
      const gallery = surface.querySelector('.portfolio-gallery')
      const items = [...surface.querySelectorAll('[data-gallery-item]')]
      const selected = surface.querySelector('[data-gallery-item][aria-pressed="true"]')
      const featured = surface.querySelector('[data-gallery-featured]')
      const image = surface.querySelector('.gallery-featured img')
      checks = [
        {
          label: 'Seven selectable gallery tiles are rendered',
          status: items.length === 7 ? 'passed' : 'needs-attention',
        },
        {
          label: 'The selected tile matches the featured item',
          status: Boolean(selected && featured && selected.dataset.galleryItem === featured.dataset.galleryFeatured && gallery?.dataset.gallerySelected === selected.dataset.galleryItem) ? 'passed' : 'needs-attention',
        },
        {
          label: 'Selecting another tile updates the featured item',
          status: gallerySource.includes('onClick={() => setSelectedId(item.id)}') && gallerySource.includes('data-gallery-featured={selected.id}') ? 'passed' : 'needs-attention',
        },
        {
          label: 'The portfolio feature displays its local image',
          status: selected?.dataset.galleryItem === 'portfolio' && image?.getAttribute('src') ? 'passed' : 'needs-attention',
        },
      ]
    }

    if (taskId === 'task-2') {
      const profiles = surface.querySelectorAll('[data-profile-card]')
      const fallbackAvatars = surface.querySelectorAll(
        '[data-profile-card] img[data-default-avatar="true"]',
      )
      const sampleProfiles = surface.querySelectorAll('.profile-sample-label')
      const notificationTypes = ['success', 'warning', 'info']
      const addButtons = notificationTypes.every((type) =>
        surface.querySelector(`[data-add-type="${type}"]`),
      )
      const demoCards = surface.querySelectorAll('.reusable-card-demo .reusable-card')
      const notificationCodeUsesMapAndKey =
        notificationSource.includes('notifications.map(') &&
        notificationSource.includes('key={notification.id}')
      const notificationCodeCanDismiss =
        notificationSource.includes('function dismissNotification') &&
        notificationSource.includes('onClick={() => dismissNotification(notification.id)}') &&
        notificationSource.includes('filter((notification) => notification.id !== id)')

      checks = [
        {
          label: 'My profile and two labeled sample profiles render with default avatars',
          status:
            profiles.length === 3 &&
            fallbackAvatars.length === 3 &&
            sampleProfiles.length === 2
              ? 'passed'
              : 'needs-attention',
        },
        {
          label: 'Success, warning, and info notification controls are present',
          status: addButtons ? 'passed' : 'needs-attention',
        },
        {
          label: 'Notification source uses .map() with a stable unique ID key',
          status: notificationCodeUsesMapAndKey ? 'passed' : 'needs-attention',
        },
        {
          label: 'Notification dismiss controls remove the selected item',
          status: notificationCodeCanDismiss ? 'passed' : 'needs-attention',
        },
        {
          label: 'The reusable Card is used with two different contents',
          status: demoCards.length === 2 ? 'passed' : 'needs-attention',
        },
      ]
    }

    if (taskId === 'task-3') {
      const productBoard = surface.querySelector('.product-board')
      const productGrid = surface.querySelector('.product-grid')
      const cards = [...surface.querySelectorAll('[data-product-card]')]
      const filterButtons = ['all', 'in-stock', 'out-of-stock'].map((filter) =>
        surface.querySelector(`[data-product-filter="${filter}"]`),
      )
      const displayedMatchesFilter =
        productGrid?.dataset.activeFilter === 'all' ||
        cards.every((card) =>
          productGrid?.dataset.activeFilter === 'in-stock'
            ? card.dataset.inStock === 'true'
            : card.dataset.inStock === 'false',
        )
      const allHaveFiveStars = cards.every(
        (card) => card.querySelectorAll('.product-stars span').length === 5,
      )
      const pricesUseWon = [...surface.querySelectorAll('.product-price')].every(
        (price) => price.textContent.trim().endsWith('원'),
      )
      const filterCounts = filterButtons.map((button) =>
        Number(button?.dataset.filterCount),
      )
      const activeFilterIndex = {
        all: 0,
        'in-stock': 1,
        'out-of-stock': 2,
      }[productGrid?.dataset.activeFilter]
      const activeFilterCount = filterCounts[activeFilterIndex]
      const currentStockCountsMatch =
        filterCounts[1] === Number(productBoard?.dataset.inStockCount) &&
        filterCounts[2] === Number(productBoard?.dataset.outOfStockCount)
      const countTotalsMatch =
        filterCounts[0] === 6 && filterCounts[1] + filterCounts[2] === 6

      checks = [
        {
          label: 'Six products and live stock filter counts match parent state',
          status:
            Number(productBoard?.dataset.productTotal) === 6 &&
            currentStockCountsMatch &&
            countTotalsMatch
              ? 'passed'
              : 'needs-attention',
        },
        {
          label: 'Visible products match the selected stock filter',
          status:
            displayedMatchesFilter &&
            Number(productGrid?.dataset.visibleCount) === cards.length &&
            cards.length === activeFilterCount
              ? 'passed'
              : 'needs-attention',
        },
        {
          label: 'Displayed products have five stars and Korean won prices',
          status: allHaveFiveStars && pricesUseWon ? 'passed' : 'needs-attention',
        },
        {
          label: 'ProductCard source formats prices with ko-KR locale',
          status: productCardSource.includes("toLocaleString('ko-KR')")
            ? 'passed'
            : 'needs-attention',
        },
        {
          label: 'Each displayed product has a stock toggle button',
          status:
            cards.length > 0 &&
            cards.every((card) => card.querySelector('.stock-toggle'))
              ? 'passed'
              : 'needs-attention',
        },
      ]
    }

    if (taskId === 'task-5') {
      const courseGrid = surface.querySelector('.course-grid')
      const courseFilter = surface.querySelector('[data-course-filter]')
      const courseCards = [...surface.querySelectorAll('[data-course-card]')]
      const gradeGrid = surface.querySelector('.grade-grid')
      const gradeCards = [...surface.querySelectorAll('[data-grade-card]')]
      const threshold = Number(gradeGrid?.dataset.gradeThreshold)
      const statusesMatchThreshold = gradeCards.every(
        (card) => {
          const passed = Number(card.dataset.score) >= threshold
          const badgeText = card.querySelector('.grade-result')?.textContent ?? ''
          return (
            passed === (card.dataset.passing === 'true') &&
            (passed ? badgeText.includes('합격 (Pass)') : badgeText.includes('불합격 (Fail)'))
          )
        },
      )
      const actualPassingCount = gradeCards.filter(
        (card) => card.dataset.passing === 'true',
      ).length
      const displayedPassingCount = Number(
        surface.querySelector('[data-passing-count] strong')?.textContent,
      )
      const courseCardsMatchFilter = courseCards.every((card) => {
        if (!courseFilter) return false
        if (courseFilter.value === 'required') return card.dataset.required === 'true'
        if (courseFilter.value === 'elective') return card.dataset.required === 'false'
        return true
      })
      const expectedCourseCount =
        courseFilter?.value === 'required'
          ? Number(courseGrid?.dataset.requiredCourseCount)
          : courseFilter?.value === 'elective'
            ? Number(courseGrid?.dataset.electiveCourseCount)
            : Number(courseGrid?.dataset.courseTotal)

      checks = [
        {
          label: 'Five courses are available and the dropdown has all three filters',
          status:
            Number(courseGrid?.dataset.courseTotal) === 5 &&
            courseFilter?.options.length === 3 &&
            courseCardsMatchFilter &&
            courseCards.length === expectedCourseCount
              ? 'passed'
              : 'needs-attention',
        },
        {
          label: 'Six grade cards use the current threshold for pass/fail status',
          status:
            Number(gradeGrid?.dataset.gradeTotal) === 6 &&
            statusesMatchThreshold &&
            Number(surface.querySelector('[data-threshold-slider]')?.value) ===
              threshold
              ? 'passed'
              : 'needs-attention',
        },
        {
          label: 'The displayed passing count matches the passing grade cards',
          status:
            actualPassingCount === displayedPassingCount
              ? 'passed'
              : 'needs-attention',
        },
        {
          label: 'The threshold slider defaults to 60 in the parent state',
          status: courseBoardSource.includes('useState(60)')
            ? 'passed'
            : 'needs-attention',
        },
      ]
    }

    setResults(checks)
  }

  const passedCount =
    results?.filter((result) => result.status === 'passed').length ?? 0

  return (
    <section className="self-checker" aria-labelledby={`${taskId}-self-check-title`}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">REAL UI CHECKS</p>
          <h3 id={`${taskId}-self-check-title`}>Self-checker</h3>
        </div>
        <button className="secondary-button" type="button" onClick={runChecks}>
          Run self-checks
        </button>
      </div>
      <p className="self-check-note">
        Checks inspect the current rendered task and relevant source text. Results
        appear only after you run them.
      </p>
      {results && (
        <div className="self-check-results" aria-live="polite">
          <p className="self-check-summary">
            {passedCount} of {results.length} checks passed. Each result reflects the rendered UI or source check shown above.
          </p>
          <ul>
            {results.map((result) => (
              <li className={`check-${result.status}`} key={result.label}>
                <span aria-hidden="true">
                  {result.status === 'passed'
                    ? '✓'
                    : result.status === 'not-tested'
                      ? '—'
                      : '!'}
                </span>
                {result.label}
                <strong>
                  {result.status === 'passed'
                    ? 'Pass'
                    : result.status === 'not-tested'
                      ? 'Not tested'
                      : 'Needs attention'}
                </strong>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export default SelfChecker
