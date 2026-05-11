import { defineStore } from 'pinia';

export const useVehicleStore = defineStore('vehicle', {
  state: () => ({
    activeVin: '000888',
    vehicles: [
      { vin: '000888', model: '秦 PLUS DM-i', plate: '京A·**888', brand: 'dynasty', brandLabel: '王朝' },
      { vin: '152331', model: '豹 8', plate: '蒙A·**666', brand: 'bao', brandLabel: '方程豹' },
      { vin: '208745', model: 'Z9 GT', plate: '苏B·**123', brand: 'tengshi', brandLabel: '腾势' }
    ]
  }),
  getters: {
    current: (state) => state.vehicles.find(v => v.vin === state.activeVin) || state.vehicles[0]
  },
  actions: {
    switchVehicle(vin) { this.activeVin = vin; }
  }
});
