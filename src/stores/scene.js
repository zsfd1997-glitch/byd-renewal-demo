import { defineStore } from 'pinia';
import { sceneData } from '../utils/mockData';

export const useSceneStore = defineStore('scene', {
  state: () => ({
    currentId: 's5',
    uploadedByDemo: false  // 用于演示：在 OCR 流程后切换到"已上传"
  }),
  getters: {
    current: (state) => sceneData[state.currentId],
    sceneList: () => Object.entries(sceneData).map(([id, s]) => ({ id, ...s }))
  },
  actions: {
    setScene(id) {
      this.currentId = id;
    },
    markUploaded() {
      this.uploadedByDemo = true;
      // 演示效果：上传后跳到 S5
      this.currentId = 's5';
    }
  }
});
