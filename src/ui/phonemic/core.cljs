(ns phonemic.core
  (:require [reagent.dom :as rd]
            [phonemic.app :as app]))

(defn mount-root []
  (when-let [root (.getElementById js/document "app")]
    (rd/render [app/app-root] root)))

(defn ^:export init []
  (mount-root))
