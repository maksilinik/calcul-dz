<template>
  <div class="subnet-calculator">
    <div class="calculator-card">
      <h2 class="calculator-title">Калькулятор подсетей</h2>
      
      <div class="input-group">
        <label for="ip-address" class="input-label">IP адрес:</label>
        <input
          id="ip-address"
          v-model="ipAddress"
          type="text"
          placeholder="192.168.1.150"
          class="input-field"
          :class="{ 'input-error': !isIpValid && ipAddress.length > 0 }"
          @keyup.enter="calculate"
        />
        <div v-if="!isIpValid && ipAddress.length > 0" class="error-message">
          Введите корректный IP адрес (например: 192.168.1.150)
        </div>
      </div>
      
      <div class="input-group">
        <label for="network-mask" class="input-label">Сетевая маска:</label>
        <select
          id="network-mask"
          v-model="selectedMask"
          class="select-field"
        >
          <option v-for="option in MASK_OPTIONS" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </div>
      
      <button
        class="calculate-button"
        :disabled="!canCalculate"
        @click="calculate"
      >
        Рассчитать
      </button>
      
      <div v-if="results" class="results-section">
        <h3 class="results-title">Результаты расчета:</h3>
        <div class="result-item">
          <span class="result-label">IP адрес:</span>
          <span class="result-value">{{ results.ip }}</span>
        </div>
        <div class="result-item">
          <span class="result-label">Маска сети:</span>
          <span class="result-value">{{ results.maskLabel }}</span>
        </div>
        <div class="result-item">
          <span class="result-label">Адрес сети:</span>
          <span class="result-value">{{ results.networkAddress }}</span>
        </div>
        <div class="result-item">
          <span class="result-label">Количество адресов:</span>
          <span class="result-value">{{ results.addressesCount }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { isIpValid } from '../utils/ipValidation'
import { getNetworkAddress, getAddressesCount } from '../utils/networkCalculations'
import { MASK_OPTIONS } from '../utils/maskOptions'

const ipAddress = ref('192.168.1.150')
const selectedMask = ref('255.255.255.0')
const results = ref<{
  ip: string
  maskLabel: string
  networkAddress: string
  addressesCount: number
} | null>(null)

const isIpValidComputed = computed(() => isIpValid(ipAddress.value))

const canCalculate = computed(() => {
  return isIpValidComputed.value && selectedMask.value
})

function calculate() {
  if (!canCalculate.value) return
  
  const maskOption = MASK_OPTIONS.find(option => option.value === selectedMask.value)
  
  results.value = {
    ip: ipAddress.value,
    maskLabel: maskOption?.label || selectedMask.value,
    networkAddress: getNetworkAddress(ipAddress.value, selectedMask.value),
    addressesCount: getAddressesCount(selectedMask.value)
  }
}
</script>

<style scoped>
.subnet-calculator {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background-color: var(--background-color);
}

.calculator-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  padding: 32px;
  width: 100%;
  max-width: 480px;
}

.calculator-title {
  margin: 0 0 24px 0;
  color: var(--primary-color);
  font-size: 24px;
  text-align: center;
}

.input-group {
  margin-bottom: 20px;
}

.input-label {
  display: block;
  margin-bottom: 8px;
  color: var(--text-color);
  font-weight: 500;
  font-size: 14px;
}

.input-field {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

.input-field:focus {
  outline: none;
  border-color: var(--primary-color);
}

.input-field.input-error {
  border-color: var(--error-color);
}

.error-message {
  color: var(--error-color);
  font-size: 12px;
  margin-top: 4px;
}

.select-field {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  font-size: 16px;
  background-color: white;
  cursor: pointer;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

.select-field:focus {
  outline: none;
  border-color: var(--primary-color);
}

.calculate-button {
  width: 100%;
  padding: 14px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-top: 8px;
}

.calculate-button:hover:not(:disabled) {
  background-color: var(--primary-dark-color);
}

.calculate-button:disabled {
  background-color: var(--disabled-color);
  cursor: not-allowed;
}

.results-section {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--border-color);
}

.results-title {
  margin: 0 0 16px 0;
  color: var(--primary-color);
  font-size: 18px;
}

.result-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-light-color);
}

.result-item:last-child {
  border-bottom: none;
}

.result-label {
  color: var(--text-secondary-color);
  font-size: 14px;
}

.result-value {
  color: var(--text-color);
  font-weight: 500;
  font-size: 16px;
  font-family: monospace;
}
</style>