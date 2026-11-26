(() => {
  const loader = document.getElementById('loader');
  const items = document.getElementById('items');
  const cacheKey = 'hse-currency-rates';
  const endpoint = 'https://students.netoservices.ru/nestjs-backend/slow-get-courses';

  function isValidRates(rates) {
    if (!rates || typeof rates !== 'object' || Array.isArray(rates)) {
      return false;
    }

    return Object.values(rates).length > 0 && Object.values(rates).every(currency => {
      return currency && typeof currency.CharCode === 'string' && Number.isFinite(currency.Value);
    });
  }

  function createCell(className, value) {
    const cell = document.createElement('div');
    cell.className = className;
    cell.textContent = value;
    return cell;
  }

  function showRates(rates) {
    const fragment = document.createDocumentFragment();

    Object.values(rates).forEach(currency => {
      const row = document.createElement('div');
      row.className = 'item';
      row.append(
        createCell('item__code', currency.CharCode),
        createCell('item__value', currency.Value),
        createCell('item__currency', 'руб.')
      );
      fragment.append(row);
    });

    items.replaceChildren(fragment);
  }

  function readCachedRates() {
    try {
      const rates = JSON.parse(localStorage.getItem(cacheKey));
      return isValidRates(rates) ? rates : null;
    } catch {
      return null;
    }
  }

  function saveRates(rates) {
    try {
      localStorage.setItem(cacheKey, JSON.stringify(rates));
    } catch {
      // Данные остаются на странице, даже если хранилище недоступно.
    }
  }

  function showError(hasCachedRates) {
    const message = document.createElement('p');
    message.setAttribute('role', 'alert');
    message.textContent = hasCachedRates
      ? 'Не удалось обновить курсы. Показаны сохранённые данные.'
      : 'Не удалось загрузить курсы валют. Обновите страницу, чтобы повторить попытку.';
    items.before(message);
  }

  async function loadRates() {
    const cachedRates = readCachedRates();

    if (cachedRates) {
      showRates(cachedRates);
    }

    loader.classList.add('loader_active');

    try {
      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error('Ошибка загрузки курсов');
      }

      const data = await response.json();
      const rates = data.response && data.response.Valute;

      if (!isValidRates(rates)) {
        throw new Error('Некорректные данные о курсах');
      }

      showRates(rates);
      saveRates(rates);
    } catch {
      showError(Boolean(cachedRates));
    } finally {
      loader.classList.remove('loader_active');
    }
  }

  loadRates();
})();
