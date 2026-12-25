<template>
  <component
    :is="iconComponent"
    v-if="iconComponent"
    v-bind="$attrs"
    :class="computedClasses"
    :style="computedStyles"
  />
</template>

<script lang="ts">
import { defineComponent, computed, defineAsyncComponent } from 'vue';
import type { IconType } from './IconRef';
import { IconRef } from './IconRef';

export default defineComponent({
  name: 'SvgIcons',
  
  props: {
    /**
     * The name of the icon to display
     * @type {string}
     */
    name: {
      type: String as () => IconType,
      required: true,
      validator: (value: string) => {
        return Object.values(IconRef).includes(value as IconRef);
      }
    },
    
    /**
     * Size of the icon (width and height in pixels)
     * @type {number}
     */
    size: {
      type: [Number, String],
      default: 24
    },
    
    /**
     * Custom width of the icon (overrides size if both are provided)
     * @type {number|string}
     */
    width: {
      type: [Number, String],
      default: null
    },
    
    /**
     * Custom height of the icon (overrides size if both are provided)
     * @type {number|string}
     */
    height: {
      type: [Number, String],
      default: null
    },
    
    /**
     * Color of the icon (can be any valid CSS color)
     * @type {string}
     */
    color: {
      type: String,
      default: 'currentColor'
    },
    
    /**
     * Additional CSS class(es) to apply to the icon
     * @type {string|string[]|object}
     */
    customClass: {
      type: [String, Array, Object],
      default: ''
    },
    
    /**
     * Whether to spin the icon with a CSS animation
     * @type {boolean}
     */
    spin: {
      type: Boolean,
      default: false
    }
  },
  
  setup(props) {
    const iconComponent = computed(() => {
      try {
        // Dynamically import the icon component
        return defineAsyncComponent(() => import(`./Icons/${props.name}.vue`).catch(() => {
          console.error(`[SvgIcons] Icon "${props.name}" not found`);
          return { render: () => null };
        }));
      } catch (error) {
        console.error(`[SvgIcons] Error loading icon "${props.name}":`, error);
        return null;
      }
    });
    
    const computedStyles = computed(() => ({
      width: props.width ? `${props.width}${isNaN(Number(props.width)) ? '' : 'px'}` : `${props.size}px`,
      height: props.height ? `${props.height}${isNaN(Number(props.height)) ? '' : 'px'}` : `${props.size}px`,
      color: props.color,
      display: 'inline-block',
      flexShrink: 0,
      verticalAlign: 'middle'
    }));
    
    const computedClasses = computed(() => [
      'svg-icon',
      `svg-icon--${String(props.name).toLowerCase()}`,
      { 'svg-icon--spin': props.spin },
      props.customClass
    ]);
    
    return {
      iconComponent,
      computedStyles,
      computedClasses
    };
  }
});
</script>

<style scoped>
.svg-icon {
  transition: color 0.2s ease-in-out;
  fill: currentColor;
}

.svg-icon--spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>