goog.provide('phonemic.config');
phonemic.config.app_name = "Phonemic";
phonemic.config.default_sample_rate = (48000);
phonemic.config.supported_transports = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"usb","usb",-1435901583),new cljs.core.Keyword(null,"adb","adb",-1052825961),new cljs.core.Keyword(null,"wifi","wifi",-1882242824),new cljs.core.Keyword(null,"bluetooth","bluetooth",1738618990)], null);
phonemic.config.transport_label = (function phonemic$config$transport_label(transport){
var G__9209 = transport;
var G__9209__$1 = (((G__9209 instanceof cljs.core.Keyword))?G__9209.fqn:null);
switch (G__9209__$1) {
case "usb":
return "USB";

break;
case "adb":
return "ADB";

break;
case "wifi":
return "Wi-Fi";

break;
case "bluetooth":
return "Bluetooth";

break;
default:
return "Unknown";

}
});

//# sourceMappingURL=phonemic.config.js.map
