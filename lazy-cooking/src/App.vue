<template>
  <!-- HEADER -->
  <header class="site-header">
    <div class="site-logo">
      <span class="logo-emoji">🍳</span>
      懶人廚房
    </div>
    <nav class="site-nav">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="nav-btn"
        :class="{ active: currentTab === tab.id }"
        @click="currentTab = tab.id"
      >
        {{ tab.emoji }} {{ tab.label }}
      </button>
    </nav>
  </header>

  <!-- HERO -->
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-tag">🎓 大學生 × 上班族 × 廚房新手</div>
      <h1>不會煮飯？<br><span>沒關係！</span></h1>
      <p class="hero-sub">從零開始，10 分鐘內上桌。<br>沒有花俏技巧，只有真的能做出來的食譜。</p>
      <div class="hero-stats">
        <div class="stat">
          <span class="stat-num">6</span>
          <span class="stat-label">道懶人食譜</span>
        </div>
        <div class="stat">
          <span class="stat-num">≤20分</span>
          <span class="stat-label">最長料理時間</span>
        </div>
        <div class="stat">
          <span class="stat-num">0</span>
          <span class="stat-label">廚藝要求</span>
        </div>
      </div>
    </div>
  </section>

  <!-- MOBILE NAV -->
  <div style="display:flex;gap:0.5rem;padding:1rem 1.5rem;background:white;border-bottom:1px solid #E8DDD2;overflow-x:auto;">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      class="filter-btn"
      :class="{ active: currentTab === tab.id }"
      @click="currentTab = tab.id"
      style="white-space:nowrap;"
    >
      {{ tab.emoji }} {{ tab.label }}
    </button>
  </div>

  <main>
    <!-- ====== 食譜區 ====== -->
    <section class="section" :class="{ active: currentTab === 'recipes' }">
      <h2 class="section-title">📖 懶人食譜庫</h2>
      <p class="section-subtitle">點選食譜，查看詳細食材與步驟</p>

      <!-- 篩選 -->
      <div class="filter-bar">
        <button
          v-for="tag in recipeTags"
          :key="tag"
          class="filter-btn"
          :class="{ active: activeTag === tag }"
          @click="activeTag = tag"
        >
          {{ tag === 'all' ? '全部' : tag }}
        </button>
      </div>

      <!-- 食譜卡片 -->
      <div class="recipe-grid">
        <div
          v-for="recipe in filteredRecipes"
          :key="recipe.id"
          class="recipe-card"
          @click="openRecipe(recipe)"
        >
          <div class="card-header" :style="{ background: recipe.color + '33' }">
            <span>{{ recipe.emoji }}</span>
            <span class="card-tag">{{ recipe.tag }}</span>
          </div>
          <div class="card-body">
            <div class="card-name">{{ recipe.name }}</div>
            <div class="card-meta">
              <span>⏱ {{ recipe.time }}</span>
              <span>
                難度
                <div class="difficulty-dots">
                  <div
                    v-for="n in 3"
                    :key="n"
                    class="dot"
                    :class="{ filled: n <= recipe.difficulty }"
                  ></div>
                </div>
              </span>
            </div>
            <button class="card-cta">查看作法 →</button>
          </div>
        </div>
      </div>

      <p v-if="filteredRecipes.length === 0" style="text-align:center;padding:3rem;color:var(--text-muted)">
        這個分類目前沒有食譜 😅
      </p>
    </section>

    <!-- ====== 器具區 ====== -->
    <section class="section" :class="{ active: currentTab === 'tools' }">
      <h2 class="section-title">🔪 廚房器具指南</h2>
      <p class="section-subtitle">從零開始打造懶人廚房，這幾樣買齊就夠了</p>

      <div class="tools-grid">
        <div v-for="tool in kitchenTools" :key="tool.id" class="tool-card">
          <div class="tool-icon">{{ tool.emoji }}</div>
          <div>
            <div class="tool-info-name">
              {{ tool.name }}
              <span class="priority-badge" :class="tool.priority === '必備' ? 'must' : 'rec'">
                {{ tool.priority }}
              </span>
            </div>
            <div class="tool-info-desc">{{ tool.desc }}</div>
            <div class="tool-price">💰 {{ tool.price }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 食材區 ====== -->
    <section class="section" :class="{ active: currentTab === 'pantry' }">
      <h2 class="section-title">🛒 常備食材清單</h2>
      <p class="section-subtitle">這 8 樣備在家，隨時可以開伙</p>

      <div class="pantry-grid">
        <div v-for="item in pantryItems" :key="item.name" class="pantry-item">
          <div class="pantry-emoji">{{ item.emoji }}</div>
          <div class="pantry-name">{{ item.name }}</div>
          <div class="pantry-cat">{{ item.category }}</div>
          <div class="pantry-note">{{ item.note }}</div>
        </div>
      </div>
    </section>

    <!-- ====== 採購清單 ====== -->
    <section class="section" :class="{ active: currentTab === 'checklist' }">
      <h2 class="section-title">✅ 新手採購清單</h2>
      <p class="section-subtitle">勾選你已有的，清楚看出還缺什麼</p>

      <div class="checklist-intro">
        💡 建議第一次採購時，先把「必備」的器具和基礎調味料全部買齊，再慢慢補充食材。
        預算大約 <strong>NT$1,500–2,500</strong> 可以把廚房基本建設完成。
      </div>

      <!-- 進度條 -->
      <div class="checklist-header">
        <span class="progress-label">已完成 {{ checkedCount }} / {{ totalItems }} 項</span>
        <button class="reset-btn" @click="resetChecklist">重置</button>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
      </div>

      <!-- 器具 -->
      <div class="checklist-group">
        <div class="checklist-group-title">廚房器具</div>
        <label
          v-for="tool in kitchenTools"
          :key="'tool-' + tool.id"
          class="check-item"
          :class="{ checked: checklist['tool-' + tool.id] }"
        >
          <input
            type="checkbox"
            :checked="checklist['tool-' + tool.id]"
            @change="toggle('tool-' + tool.id)"
          />
          <div class="check-item-content">
            <div class="check-name">{{ tool.emoji }} {{ tool.name }}</div>
            <div class="check-note">{{ tool.price }}</div>
          </div>
        </label>
      </div>

      <!-- 食材 -->
      <div class="checklist-group">
        <div class="checklist-group-title">常備食材 & 調味料</div>
        <label
          v-for="item in pantryItems"
          :key="'pantry-' + item.name"
          class="check-item"
          :class="{ checked: checklist['pantry-' + item.name] }"
        >
          <input
            type="checkbox"
            :checked="checklist['pantry-' + item.name]"
            @change="toggle('pantry-' + item.name)"
          />
          <div class="check-item-content">
            <div class="check-name">{{ item.emoji }} {{ item.name }}</div>
            <div class="check-note">{{ item.note }}</div>
          </div>
        </label>
      </div>

      <!-- 完成徽章 -->
      <div v-if="progressPercent === 100" class="complete-badge">
        🎉 全部備齊！你已經是準懶人料理師了
      </div>
    </section>
  </main>

  <!-- ====== 食譜 Modal ====== -->
  <div v-if="selectedRecipe" class="modal-overlay" @click.self="closeRecipe">
    <div class="modal">
      <div class="modal-header">
        <span class="modal-emoji">{{ selectedRecipe.emoji }}</span>
        <div class="modal-title-block">
          <div class="modal-name">{{ selectedRecipe.name }}</div>
          <div class="modal-meta">
            <span>⏱ {{ selectedRecipe.time }}</span>
            <span>🔥 {{ selectedRecipe.calories }}</span>
            <span>{{ selectedRecipe.tag }}</span>
          </div>
        </div>
        <button class="modal-close" @click="closeRecipe">✕</button>
      </div>

      <div class="modal-body">
        <!-- 器具 -->
        <div class="modal-section">
          <h3>需要的器具</h3>
          <div class="tools-list">
            <span v-for="tool in selectedRecipe.tools" :key="tool" class="tool-chip">
              {{ tool }}
            </span>
          </div>
        </div>

        <!-- 食材 -->
        <div class="modal-section">
          <h3>食材清單</h3>
          <ul class="ingredient-list">
            <li v-for="ing in selectedRecipe.ingredients" :key="ing">{{ ing }}</li>
          </ul>
        </div>

        <!-- 步驟 -->
        <div class="modal-section">
          <h3>料理步驟</h3>
          <ol class="steps-list">
            <li v-for="(step, index) in selectedRecipe.steps" :key="index" class="step-item">
              <span class="step-num">{{ index + 1 }}</span>
              <span class="step-text">{{ step }}</span>
            </li>
          </ol>
        </div>

        <!-- 小技巧 -->
        <div class="tips-box">
          💡 <strong>懶人撇步：</strong>{{ selectedRecipe.tips }}
        </div>
      </div>
    </div>
  </div>

  <!-- FOOTER -->
  <footer class="site-footer">
    <p>🍳 <strong>懶人廚房</strong> — Vue.js 期末專案 | 教誰都能做的簡單料理</p>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { recipes, kitchenTools, pantryItems } from './data/recipes.js'

// Tabs
const tabs = [
  { id: 'recipes', label: '食譜庫', emoji: '📖' },
  { id: 'tools',   label: '器具指南', emoji: '🔪' },
  { id: 'pantry',  label: '常備食材', emoji: '🛒' },
  { id: 'checklist', label: '採購清單', emoji: '✅' }
]
const currentTab = ref('recipes')

// Recipes
const activeTag = ref('all')
const selectedRecipe = ref(null)

const recipeTags = computed(() => {
  const tags = [...new Set(recipes.map(r => r.tag))]
  return ['all', ...tags]
})

const filteredRecipes = computed(() =>
  activeTag.value === 'all'
    ? recipes
    : recipes.filter(r => r.tag === activeTag.value)
)

function openRecipe(recipe) { selectedRecipe.value = recipe }
function closeRecipe() { selectedRecipe.value = null }

// Checklist
const checklist = ref({})

const totalItems = computed(() => kitchenTools.length + pantryItems.length)

const checkedCount = computed(() =>
  Object.values(checklist.value).filter(Boolean).length
)

const progressPercent = computed(() =>
  totalItems.value === 0 ? 0 : Math.round((checkedCount.value / totalItems.value) * 100)
)

function toggle(key) {
  checklist.value[key] = !checklist.value[key]
}

function resetChecklist() {
  checklist.value = {}
}
</script>
