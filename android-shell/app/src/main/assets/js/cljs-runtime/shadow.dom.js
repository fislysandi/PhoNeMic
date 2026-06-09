goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_11189 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null, this$));
} else {
var m__5349__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null, this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_11189(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_11194 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null, this$));
} else {
var m__5349__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null, this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_11194(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__10124 = coll;
var G__10125 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__10124,G__10125) : shadow.dom.lazy_native_coll_seq.call(null, G__10124,G__10125));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5002__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null, );
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__10129 = arguments.length;
switch (G__10129) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__10131 = arguments.length;
switch (G__10131) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__10133 = arguments.length;
switch (G__10133) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__10137 = arguments.length;
switch (G__10137) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__10146 = arguments.length;
switch (G__10146) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__10150 = arguments.length;
switch (G__10150) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
}));
}catch (e10152){if((e10152 instanceof Object)){
var e = e10152;
return console.log("didnt support attachEvent",el,e);
} else {
throw e10152;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__10155 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__10156 = null;
var count__10157 = (0);
var i__10158 = (0);
while(true){
if((i__10158 < count__10157)){
var el = chunk__10156.cljs$core$IIndexed$_nth$arity$2(null, i__10158);
var handler_11260__$1 = ((function (seq__10155,chunk__10156,count__10157,i__10158,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});})(seq__10155,chunk__10156,count__10157,i__10158,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_11260__$1);


var G__11261 = seq__10155;
var G__11262 = chunk__10156;
var G__11263 = count__10157;
var G__11264 = (i__10158 + (1));
seq__10155 = G__11261;
chunk__10156 = G__11262;
count__10157 = G__11263;
i__10158 = G__11264;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10155);
if(temp__5804__auto__){
var seq__10155__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10155__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10155__$1);
var G__11265 = cljs.core.chunk_rest(seq__10155__$1);
var G__11266 = c__5525__auto__;
var G__11267 = cljs.core.count(c__5525__auto__);
var G__11268 = (0);
seq__10155 = G__11265;
chunk__10156 = G__11266;
count__10157 = G__11267;
i__10158 = G__11268;
continue;
} else {
var el = cljs.core.first(seq__10155__$1);
var handler_11269__$1 = ((function (seq__10155,chunk__10156,count__10157,i__10158,el,seq__10155__$1,temp__5804__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});})(seq__10155,chunk__10156,count__10157,i__10158,el,seq__10155__$1,temp__5804__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_11269__$1);


var G__11271 = cljs.core.next(seq__10155__$1);
var G__11272 = null;
var G__11273 = (0);
var G__11274 = (0);
seq__10155 = G__11271;
chunk__10156 = G__11272;
count__10157 = G__11273;
i__10158 = G__11274;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__10167 = arguments.length;
switch (G__10167) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__10177 = cljs.core.seq(events);
var chunk__10178 = null;
var count__10179 = (0);
var i__10180 = (0);
while(true){
if((i__10180 < count__10179)){
var vec__10191 = chunk__10178.cljs$core$IIndexed$_nth$arity$2(null, i__10180);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10191,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10191,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__11309 = seq__10177;
var G__11310 = chunk__10178;
var G__11311 = count__10179;
var G__11312 = (i__10180 + (1));
seq__10177 = G__11309;
chunk__10178 = G__11310;
count__10179 = G__11311;
i__10180 = G__11312;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10177);
if(temp__5804__auto__){
var seq__10177__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10177__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10177__$1);
var G__11316 = cljs.core.chunk_rest(seq__10177__$1);
var G__11317 = c__5525__auto__;
var G__11318 = cljs.core.count(c__5525__auto__);
var G__11319 = (0);
seq__10177 = G__11316;
chunk__10178 = G__11317;
count__10179 = G__11318;
i__10180 = G__11319;
continue;
} else {
var vec__10195 = cljs.core.first(seq__10177__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10195,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10195,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__11320 = cljs.core.next(seq__10177__$1);
var G__11321 = null;
var G__11322 = (0);
var G__11323 = (0);
seq__10177 = G__11320;
chunk__10178 = G__11321;
count__10179 = G__11322;
i__10180 = G__11323;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__10198 = cljs.core.seq(styles);
var chunk__10199 = null;
var count__10200 = (0);
var i__10201 = (0);
while(true){
if((i__10201 < count__10200)){
var vec__10211 = chunk__10199.cljs$core$IIndexed$_nth$arity$2(null, i__10201);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10211,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10211,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__11332 = seq__10198;
var G__11333 = chunk__10199;
var G__11334 = count__10200;
var G__11335 = (i__10201 + (1));
seq__10198 = G__11332;
chunk__10199 = G__11333;
count__10200 = G__11334;
i__10201 = G__11335;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10198);
if(temp__5804__auto__){
var seq__10198__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10198__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10198__$1);
var G__11387 = cljs.core.chunk_rest(seq__10198__$1);
var G__11388 = c__5525__auto__;
var G__11389 = cljs.core.count(c__5525__auto__);
var G__11390 = (0);
seq__10198 = G__11387;
chunk__10199 = G__11388;
count__10200 = G__11389;
i__10201 = G__11390;
continue;
} else {
var vec__10215 = cljs.core.first(seq__10198__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10215,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10215,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__11402 = cljs.core.next(seq__10198__$1);
var G__11403 = null;
var G__11404 = (0);
var G__11405 = (0);
seq__10198 = G__11402;
chunk__10199 = G__11403;
count__10200 = G__11404;
i__10201 = G__11405;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__10220_11410 = key;
var G__10220_11411__$1 = (((G__10220_11410 instanceof cljs.core.Keyword))?G__10220_11410.fqn:null);
switch (G__10220_11411__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_11424 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5002__auto__ = goog.string.startsWith(ks_11424,"data-");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return goog.string.startsWith(ks_11424,"aria-");
}
})())){
el.setAttribute(ks_11424,value);
} else {
(el[ks_11424] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__10233){
var map__10234 = p__10233;
var map__10234__$1 = cljs.core.__destructure_map(map__10234);
var props = map__10234__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__10234__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__10235 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10235,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10235,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10235,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__10238 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__10238,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__10238;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__10242 = arguments.length;
switch (G__10242) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__10245){
var vec__10246 = p__10245;
var seq__10247 = cljs.core.seq(vec__10246);
var first__10248 = cljs.core.first(seq__10247);
var seq__10247__$1 = cljs.core.next(seq__10247);
var nn = first__10248;
var first__10248__$1 = cljs.core.first(seq__10247__$1);
var seq__10247__$2 = cljs.core.next(seq__10247__$1);
var np = first__10248__$1;
var nc = seq__10247__$2;
var node = vec__10246;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__10249 = nn;
var G__10250 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__10249,G__10250) : create_fn.call(null, G__10249,G__10250));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null, nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__10251 = nn;
var G__10252 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__10251,G__10252) : create_fn.call(null, G__10251,G__10252));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__10253 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10253,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10253,(1),null);
var seq__10257_11469 = cljs.core.seq(node_children);
var chunk__10258_11470 = null;
var count__10259_11472 = (0);
var i__10260_11473 = (0);
while(true){
if((i__10260_11473 < count__10259_11472)){
var child_struct_11475 = chunk__10258_11470.cljs$core$IIndexed$_nth$arity$2(null, i__10260_11473);
var children_11476 = shadow.dom.dom_node(child_struct_11475);
if(cljs.core.seq_QMARK_(children_11476)){
var seq__10295_11477 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_11476));
var chunk__10297_11478 = null;
var count__10298_11479 = (0);
var i__10299_11480 = (0);
while(true){
if((i__10299_11480 < count__10298_11479)){
var child_11484 = chunk__10297_11478.cljs$core$IIndexed$_nth$arity$2(null, i__10299_11480);
if(cljs.core.truth_(child_11484)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_11484);


var G__11514 = seq__10295_11477;
var G__11515 = chunk__10297_11478;
var G__11516 = count__10298_11479;
var G__11517 = (i__10299_11480 + (1));
seq__10295_11477 = G__11514;
chunk__10297_11478 = G__11515;
count__10298_11479 = G__11516;
i__10299_11480 = G__11517;
continue;
} else {
var G__11518 = seq__10295_11477;
var G__11519 = chunk__10297_11478;
var G__11520 = count__10298_11479;
var G__11521 = (i__10299_11480 + (1));
seq__10295_11477 = G__11518;
chunk__10297_11478 = G__11519;
count__10298_11479 = G__11520;
i__10299_11480 = G__11521;
continue;
}
} else {
var temp__5804__auto___11522 = cljs.core.seq(seq__10295_11477);
if(temp__5804__auto___11522){
var seq__10295_11523__$1 = temp__5804__auto___11522;
if(cljs.core.chunked_seq_QMARK_(seq__10295_11523__$1)){
var c__5525__auto___11526 = cljs.core.chunk_first(seq__10295_11523__$1);
var G__11527 = cljs.core.chunk_rest(seq__10295_11523__$1);
var G__11528 = c__5525__auto___11526;
var G__11529 = cljs.core.count(c__5525__auto___11526);
var G__11530 = (0);
seq__10295_11477 = G__11527;
chunk__10297_11478 = G__11528;
count__10298_11479 = G__11529;
i__10299_11480 = G__11530;
continue;
} else {
var child_11532 = cljs.core.first(seq__10295_11523__$1);
if(cljs.core.truth_(child_11532)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_11532);


var G__11534 = cljs.core.next(seq__10295_11523__$1);
var G__11537 = null;
var G__11538 = (0);
var G__11539 = (0);
seq__10295_11477 = G__11534;
chunk__10297_11478 = G__11537;
count__10298_11479 = G__11538;
i__10299_11480 = G__11539;
continue;
} else {
var G__11549 = cljs.core.next(seq__10295_11523__$1);
var G__11550 = null;
var G__11551 = (0);
var G__11552 = (0);
seq__10295_11477 = G__11549;
chunk__10297_11478 = G__11550;
count__10298_11479 = G__11551;
i__10299_11480 = G__11552;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_11476);
}


var G__11553 = seq__10257_11469;
var G__11554 = chunk__10258_11470;
var G__11555 = count__10259_11472;
var G__11556 = (i__10260_11473 + (1));
seq__10257_11469 = G__11553;
chunk__10258_11470 = G__11554;
count__10259_11472 = G__11555;
i__10260_11473 = G__11556;
continue;
} else {
var temp__5804__auto___11558 = cljs.core.seq(seq__10257_11469);
if(temp__5804__auto___11558){
var seq__10257_11559__$1 = temp__5804__auto___11558;
if(cljs.core.chunked_seq_QMARK_(seq__10257_11559__$1)){
var c__5525__auto___11560 = cljs.core.chunk_first(seq__10257_11559__$1);
var G__11561 = cljs.core.chunk_rest(seq__10257_11559__$1);
var G__11562 = c__5525__auto___11560;
var G__11563 = cljs.core.count(c__5525__auto___11560);
var G__11564 = (0);
seq__10257_11469 = G__11561;
chunk__10258_11470 = G__11562;
count__10259_11472 = G__11563;
i__10260_11473 = G__11564;
continue;
} else {
var child_struct_11566 = cljs.core.first(seq__10257_11559__$1);
var children_11567 = shadow.dom.dom_node(child_struct_11566);
if(cljs.core.seq_QMARK_(children_11567)){
var seq__10301_11584 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_11567));
var chunk__10303_11585 = null;
var count__10304_11586 = (0);
var i__10305_11587 = (0);
while(true){
if((i__10305_11587 < count__10304_11586)){
var child_11588 = chunk__10303_11585.cljs$core$IIndexed$_nth$arity$2(null, i__10305_11587);
if(cljs.core.truth_(child_11588)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_11588);


var G__11590 = seq__10301_11584;
var G__11591 = chunk__10303_11585;
var G__11592 = count__10304_11586;
var G__11593 = (i__10305_11587 + (1));
seq__10301_11584 = G__11590;
chunk__10303_11585 = G__11591;
count__10304_11586 = G__11592;
i__10305_11587 = G__11593;
continue;
} else {
var G__11594 = seq__10301_11584;
var G__11595 = chunk__10303_11585;
var G__11596 = count__10304_11586;
var G__11597 = (i__10305_11587 + (1));
seq__10301_11584 = G__11594;
chunk__10303_11585 = G__11595;
count__10304_11586 = G__11596;
i__10305_11587 = G__11597;
continue;
}
} else {
var temp__5804__auto___11599__$1 = cljs.core.seq(seq__10301_11584);
if(temp__5804__auto___11599__$1){
var seq__10301_11600__$1 = temp__5804__auto___11599__$1;
if(cljs.core.chunked_seq_QMARK_(seq__10301_11600__$1)){
var c__5525__auto___11601 = cljs.core.chunk_first(seq__10301_11600__$1);
var G__11602 = cljs.core.chunk_rest(seq__10301_11600__$1);
var G__11603 = c__5525__auto___11601;
var G__11604 = cljs.core.count(c__5525__auto___11601);
var G__11605 = (0);
seq__10301_11584 = G__11602;
chunk__10303_11585 = G__11603;
count__10304_11586 = G__11604;
i__10305_11587 = G__11605;
continue;
} else {
var child_11607 = cljs.core.first(seq__10301_11600__$1);
if(cljs.core.truth_(child_11607)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_11607);


var G__11608 = cljs.core.next(seq__10301_11600__$1);
var G__11609 = null;
var G__11610 = (0);
var G__11611 = (0);
seq__10301_11584 = G__11608;
chunk__10303_11585 = G__11609;
count__10304_11586 = G__11610;
i__10305_11587 = G__11611;
continue;
} else {
var G__11614 = cljs.core.next(seq__10301_11600__$1);
var G__11615 = null;
var G__11616 = (0);
var G__11617 = (0);
seq__10301_11584 = G__11614;
chunk__10303_11585 = G__11615;
count__10304_11586 = G__11616;
i__10305_11587 = G__11617;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_11567);
}


var G__11619 = cljs.core.next(seq__10257_11559__$1);
var G__11620 = null;
var G__11621 = (0);
var G__11622 = (0);
seq__10257_11469 = G__11619;
chunk__10258_11470 = G__11620;
count__10259_11472 = G__11621;
i__10260_11473 = G__11622;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__10318 = cljs.core.seq(node);
var chunk__10319 = null;
var count__10320 = (0);
var i__10321 = (0);
while(true){
if((i__10321 < count__10320)){
var n = chunk__10319.cljs$core$IIndexed$_nth$arity$2(null, i__10321);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null, n));


var G__11630 = seq__10318;
var G__11631 = chunk__10319;
var G__11632 = count__10320;
var G__11633 = (i__10321 + (1));
seq__10318 = G__11630;
chunk__10319 = G__11631;
count__10320 = G__11632;
i__10321 = G__11633;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10318);
if(temp__5804__auto__){
var seq__10318__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10318__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10318__$1);
var G__11640 = cljs.core.chunk_rest(seq__10318__$1);
var G__11641 = c__5525__auto__;
var G__11642 = cljs.core.count(c__5525__auto__);
var G__11643 = (0);
seq__10318 = G__11640;
chunk__10319 = G__11641;
count__10320 = G__11642;
i__10321 = G__11643;
continue;
} else {
var n = cljs.core.first(seq__10318__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null, n));


var G__11654 = cljs.core.next(seq__10318__$1);
var G__11655 = null;
var G__11656 = (0);
var G__11657 = (0);
seq__10318 = G__11654;
chunk__10319 = G__11655;
count__10320 = G__11656;
i__10321 = G__11657;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__10343 = arguments.length;
switch (G__10343) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__10348 = arguments.length;
switch (G__10348) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__10413 = arguments.length;
switch (G__10413) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5002__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5732__auto__ = [];
var len__5726__auto___11679 = arguments.length;
var i__5727__auto___11680 = (0);
while(true){
if((i__5727__auto___11680 < len__5726__auto___11679)){
args__5732__auto__.push((arguments[i__5727__auto___11680]));

var G__11681 = (i__5727__auto___11680 + (1));
i__5727__auto___11680 = G__11681;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__10434_11684 = cljs.core.seq(nodes);
var chunk__10435_11685 = null;
var count__10436_11686 = (0);
var i__10437_11687 = (0);
while(true){
if((i__10437_11687 < count__10436_11686)){
var node_11688 = chunk__10435_11685.cljs$core$IIndexed$_nth$arity$2(null, i__10437_11687);
fragment.appendChild(shadow.dom._to_dom(node_11688));


var G__11689 = seq__10434_11684;
var G__11690 = chunk__10435_11685;
var G__11691 = count__10436_11686;
var G__11692 = (i__10437_11687 + (1));
seq__10434_11684 = G__11689;
chunk__10435_11685 = G__11690;
count__10436_11686 = G__11691;
i__10437_11687 = G__11692;
continue;
} else {
var temp__5804__auto___11693 = cljs.core.seq(seq__10434_11684);
if(temp__5804__auto___11693){
var seq__10434_11694__$1 = temp__5804__auto___11693;
if(cljs.core.chunked_seq_QMARK_(seq__10434_11694__$1)){
var c__5525__auto___11695 = cljs.core.chunk_first(seq__10434_11694__$1);
var G__11696 = cljs.core.chunk_rest(seq__10434_11694__$1);
var G__11697 = c__5525__auto___11695;
var G__11698 = cljs.core.count(c__5525__auto___11695);
var G__11699 = (0);
seq__10434_11684 = G__11696;
chunk__10435_11685 = G__11697;
count__10436_11686 = G__11698;
i__10437_11687 = G__11699;
continue;
} else {
var node_11737 = cljs.core.first(seq__10434_11694__$1);
fragment.appendChild(shadow.dom._to_dom(node_11737));


var G__11758 = cljs.core.next(seq__10434_11694__$1);
var G__11759 = null;
var G__11760 = (0);
var G__11761 = (0);
seq__10434_11684 = G__11758;
chunk__10435_11685 = G__11759;
count__10436_11686 = G__11760;
i__10437_11687 = G__11761;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq10418){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq10418));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__10476_11764 = cljs.core.seq(scripts);
var chunk__10477_11765 = null;
var count__10478_11766 = (0);
var i__10479_11767 = (0);
while(true){
if((i__10479_11767 < count__10478_11766)){
var vec__10516_11795 = chunk__10477_11765.cljs$core$IIndexed$_nth$arity$2(null, i__10479_11767);
var script_tag_11796 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10516_11795,(0),null);
var script_body_11797 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10516_11795,(1),null);
eval(script_body_11797);


var G__11798 = seq__10476_11764;
var G__11799 = chunk__10477_11765;
var G__11800 = count__10478_11766;
var G__11801 = (i__10479_11767 + (1));
seq__10476_11764 = G__11798;
chunk__10477_11765 = G__11799;
count__10478_11766 = G__11800;
i__10479_11767 = G__11801;
continue;
} else {
var temp__5804__auto___11802 = cljs.core.seq(seq__10476_11764);
if(temp__5804__auto___11802){
var seq__10476_11803__$1 = temp__5804__auto___11802;
if(cljs.core.chunked_seq_QMARK_(seq__10476_11803__$1)){
var c__5525__auto___11805 = cljs.core.chunk_first(seq__10476_11803__$1);
var G__11806 = cljs.core.chunk_rest(seq__10476_11803__$1);
var G__11807 = c__5525__auto___11805;
var G__11808 = cljs.core.count(c__5525__auto___11805);
var G__11809 = (0);
seq__10476_11764 = G__11806;
chunk__10477_11765 = G__11807;
count__10478_11766 = G__11808;
i__10479_11767 = G__11809;
continue;
} else {
var vec__10548_11810 = cljs.core.first(seq__10476_11803__$1);
var script_tag_11811 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10548_11810,(0),null);
var script_body_11812 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10548_11810,(1),null);
eval(script_body_11812);


var G__11814 = cljs.core.next(seq__10476_11803__$1);
var G__11815 = null;
var G__11816 = (0);
var G__11817 = (0);
seq__10476_11764 = G__11814;
chunk__10477_11765 = G__11815;
count__10478_11766 = G__11816;
i__10479_11767 = G__11817;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__10561){
var vec__10569 = p__10561;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10569,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10569,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__10606 = arguments.length;
switch (G__10606) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__10709 = cljs.core.seq(style_keys);
var chunk__10710 = null;
var count__10711 = (0);
var i__10712 = (0);
while(true){
if((i__10712 < count__10711)){
var it = chunk__10710.cljs$core$IIndexed$_nth$arity$2(null, i__10712);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__11862 = seq__10709;
var G__11863 = chunk__10710;
var G__11864 = count__10711;
var G__11865 = (i__10712 + (1));
seq__10709 = G__11862;
chunk__10710 = G__11863;
count__10711 = G__11864;
i__10712 = G__11865;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10709);
if(temp__5804__auto__){
var seq__10709__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10709__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10709__$1);
var G__11866 = cljs.core.chunk_rest(seq__10709__$1);
var G__11867 = c__5525__auto__;
var G__11868 = cljs.core.count(c__5525__auto__);
var G__11869 = (0);
seq__10709 = G__11866;
chunk__10710 = G__11867;
count__10711 = G__11868;
i__10712 = G__11869;
continue;
} else {
var it = cljs.core.first(seq__10709__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__11874 = cljs.core.next(seq__10709__$1);
var G__11875 = null;
var G__11876 = (0);
var G__11877 = (0);
seq__10709 = G__11874;
chunk__10710 = G__11875;
count__10711 = G__11876;
i__10712 = G__11877;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null, k__5301__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k10726,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__10740 = k10726;
var G__10740__$1 = (((G__10740 instanceof cljs.core.Keyword))?G__10740.fqn:null);
switch (G__10740__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k10726,else__5303__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__10746){
var vec__10747 = p__10746;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10747,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10747,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null, ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__10725){
var self__ = this;
var G__10725__$1 = this;
return (new cljs.core.RecordIter((0),G__10725__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this10727,other10728){
var self__ = this;
var this10727__$1 = this;
return (((!((other10728 == null)))) && ((((this10727__$1.constructor === other10728.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10727__$1.x,other10728.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10727__$1.y,other10728.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10727__$1.__extmap,other10728.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k10726){
var self__ = this;
var this__5307__auto____$1 = this;
var G__10761 = k10726;
var G__10761__$1 = (((G__10761 instanceof cljs.core.Keyword))?G__10761.fqn:null);
switch (G__10761__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k10726);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__10725){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__10767 = cljs.core.keyword_identical_QMARK_;
var expr__10768 = k__5309__auto__;
if(cljs.core.truth_((pred__10767.cljs$core$IFn$_invoke$arity$2 ? pred__10767.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__10768) : pred__10767.call(null, new cljs.core.Keyword(null,"x","x",2099068185),expr__10768)))){
return (new shadow.dom.Coordinate(G__10725,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__10767.cljs$core$IFn$_invoke$arity$2 ? pred__10767.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__10768) : pred__10767.call(null, new cljs.core.Keyword(null,"y","y",-1757859776),expr__10768)))){
return (new shadow.dom.Coordinate(self__.x,G__10725,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__10725),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__10725){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__10725,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null, cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__10731){
var extmap__5342__auto__ = (function (){var G__10802 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__10731,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__10731)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__10802);
} else {
return G__10802;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__10731),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__10731),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null, k__5301__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k10829,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__10848 = k10829;
var G__10848__$1 = (((G__10848 instanceof cljs.core.Keyword))?G__10848.fqn:null);
switch (G__10848__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k10829,else__5303__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__10851){
var vec__10852 = p__10851;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10852,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10852,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null, ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Size{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__10828){
var self__ = this;
var G__10828__$1 = this;
return (new cljs.core.RecordIter((0),G__10828__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this10830,other10831){
var self__ = this;
var this10830__$1 = this;
return (((!((other10831 == null)))) && ((((this10830__$1.constructor === other10831.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10830__$1.w,other10831.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10830__$1.h,other10831.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10830__$1.__extmap,other10831.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k10829){
var self__ = this;
var this__5307__auto____$1 = this;
var G__10905 = k10829;
var G__10905__$1 = (((G__10905 instanceof cljs.core.Keyword))?G__10905.fqn:null);
switch (G__10905__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k10829);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__10828){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__10911 = cljs.core.keyword_identical_QMARK_;
var expr__10912 = k__5309__auto__;
if(cljs.core.truth_((pred__10911.cljs$core$IFn$_invoke$arity$2 ? pred__10911.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__10912) : pred__10911.call(null, new cljs.core.Keyword(null,"w","w",354169001),expr__10912)))){
return (new shadow.dom.Size(G__10828,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__10911.cljs$core$IFn$_invoke$arity$2 ? pred__10911.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__10912) : pred__10911.call(null, new cljs.core.Keyword(null,"h","h",1109658740),expr__10912)))){
return (new shadow.dom.Size(self__.w,G__10828,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__10828),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__10828){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__10828,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null, cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__10840){
var extmap__5342__auto__ = (function (){var G__10936 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__10840,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__10840)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__10936);
} else {
return G__10936;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__10840),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__10840),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5590__auto__ = opts;
var l__5591__auto__ = a__5590__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5591__auto__)){
var G__11952 = (i + (1));
var G__11953 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__11952;
ret = G__11953;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__10966){
var vec__10968 = p__10966;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10968,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10968,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__10975 = arguments.length;
switch (G__10975) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5802__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5802__auto__)){
var child = temp__5802__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__11960 = ps;
var G__11961 = (i + (1));
el__$1 = G__11960;
i = G__11961;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null, parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__10997 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10997,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10997,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10997,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__11000_12001 = cljs.core.seq(props);
var chunk__11001_12002 = null;
var count__11002_12003 = (0);
var i__11003_12004 = (0);
while(true){
if((i__11003_12004 < count__11002_12003)){
var vec__11016_12005 = chunk__11001_12002.cljs$core$IIndexed$_nth$arity$2(null, i__11003_12004);
var k_12006 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11016_12005,(0),null);
var v_12007 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11016_12005,(1),null);
el.setAttributeNS((function (){var temp__5804__auto__ = cljs.core.namespace(k_12006);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_12006),v_12007);


var G__12008 = seq__11000_12001;
var G__12009 = chunk__11001_12002;
var G__12010 = count__11002_12003;
var G__12011 = (i__11003_12004 + (1));
seq__11000_12001 = G__12008;
chunk__11001_12002 = G__12009;
count__11002_12003 = G__12010;
i__11003_12004 = G__12011;
continue;
} else {
var temp__5804__auto___12012 = cljs.core.seq(seq__11000_12001);
if(temp__5804__auto___12012){
var seq__11000_12013__$1 = temp__5804__auto___12012;
if(cljs.core.chunked_seq_QMARK_(seq__11000_12013__$1)){
var c__5525__auto___12014 = cljs.core.chunk_first(seq__11000_12013__$1);
var G__12015 = cljs.core.chunk_rest(seq__11000_12013__$1);
var G__12016 = c__5525__auto___12014;
var G__12017 = cljs.core.count(c__5525__auto___12014);
var G__12018 = (0);
seq__11000_12001 = G__12015;
chunk__11001_12002 = G__12016;
count__11002_12003 = G__12017;
i__11003_12004 = G__12018;
continue;
} else {
var vec__11026_12019 = cljs.core.first(seq__11000_12013__$1);
var k_12020 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11026_12019,(0),null);
var v_12021 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11026_12019,(1),null);
el.setAttributeNS((function (){var temp__5804__auto____$1 = cljs.core.namespace(k_12020);
if(cljs.core.truth_(temp__5804__auto____$1)){
var ns = temp__5804__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_12020),v_12021);


var G__12023 = cljs.core.next(seq__11000_12013__$1);
var G__12024 = null;
var G__12025 = (0);
var G__12026 = (0);
seq__11000_12001 = G__12023;
chunk__11001_12002 = G__12024;
count__11002_12003 = G__12025;
i__11003_12004 = G__12026;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null, );
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__11045 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11045,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11045,(1),null);
var seq__11050_12032 = cljs.core.seq(node_children);
var chunk__11052_12033 = null;
var count__11053_12034 = (0);
var i__11054_12035 = (0);
while(true){
if((i__11054_12035 < count__11053_12034)){
var child_struct_12036 = chunk__11052_12033.cljs$core$IIndexed$_nth$arity$2(null, i__11054_12035);
if((!((child_struct_12036 == null)))){
if(typeof child_struct_12036 === 'string'){
var text_12037 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_12037),child_struct_12036].join(''));
} else {
var children_12038 = shadow.dom.svg_node(child_struct_12036);
if(cljs.core.seq_QMARK_(children_12038)){
var seq__11110_12039 = cljs.core.seq(children_12038);
var chunk__11112_12040 = null;
var count__11113_12041 = (0);
var i__11114_12042 = (0);
while(true){
if((i__11114_12042 < count__11113_12041)){
var child_12043 = chunk__11112_12040.cljs$core$IIndexed$_nth$arity$2(null, i__11114_12042);
if(cljs.core.truth_(child_12043)){
node.appendChild(child_12043);


var G__12044 = seq__11110_12039;
var G__12045 = chunk__11112_12040;
var G__12046 = count__11113_12041;
var G__12047 = (i__11114_12042 + (1));
seq__11110_12039 = G__12044;
chunk__11112_12040 = G__12045;
count__11113_12041 = G__12046;
i__11114_12042 = G__12047;
continue;
} else {
var G__12048 = seq__11110_12039;
var G__12049 = chunk__11112_12040;
var G__12050 = count__11113_12041;
var G__12051 = (i__11114_12042 + (1));
seq__11110_12039 = G__12048;
chunk__11112_12040 = G__12049;
count__11113_12041 = G__12050;
i__11114_12042 = G__12051;
continue;
}
} else {
var temp__5804__auto___12053 = cljs.core.seq(seq__11110_12039);
if(temp__5804__auto___12053){
var seq__11110_12054__$1 = temp__5804__auto___12053;
if(cljs.core.chunked_seq_QMARK_(seq__11110_12054__$1)){
var c__5525__auto___12056 = cljs.core.chunk_first(seq__11110_12054__$1);
var G__12057 = cljs.core.chunk_rest(seq__11110_12054__$1);
var G__12058 = c__5525__auto___12056;
var G__12059 = cljs.core.count(c__5525__auto___12056);
var G__12060 = (0);
seq__11110_12039 = G__12057;
chunk__11112_12040 = G__12058;
count__11113_12041 = G__12059;
i__11114_12042 = G__12060;
continue;
} else {
var child_12062 = cljs.core.first(seq__11110_12054__$1);
if(cljs.core.truth_(child_12062)){
node.appendChild(child_12062);


var G__12065 = cljs.core.next(seq__11110_12054__$1);
var G__12066 = null;
var G__12067 = (0);
var G__12068 = (0);
seq__11110_12039 = G__12065;
chunk__11112_12040 = G__12066;
count__11113_12041 = G__12067;
i__11114_12042 = G__12068;
continue;
} else {
var G__12069 = cljs.core.next(seq__11110_12054__$1);
var G__12070 = null;
var G__12071 = (0);
var G__12072 = (0);
seq__11110_12039 = G__12069;
chunk__11112_12040 = G__12070;
count__11113_12041 = G__12071;
i__11114_12042 = G__12072;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_12038);
}
}


var G__12073 = seq__11050_12032;
var G__12074 = chunk__11052_12033;
var G__12075 = count__11053_12034;
var G__12076 = (i__11054_12035 + (1));
seq__11050_12032 = G__12073;
chunk__11052_12033 = G__12074;
count__11053_12034 = G__12075;
i__11054_12035 = G__12076;
continue;
} else {
var G__12078 = seq__11050_12032;
var G__12079 = chunk__11052_12033;
var G__12080 = count__11053_12034;
var G__12081 = (i__11054_12035 + (1));
seq__11050_12032 = G__12078;
chunk__11052_12033 = G__12079;
count__11053_12034 = G__12080;
i__11054_12035 = G__12081;
continue;
}
} else {
var temp__5804__auto___12082 = cljs.core.seq(seq__11050_12032);
if(temp__5804__auto___12082){
var seq__11050_12083__$1 = temp__5804__auto___12082;
if(cljs.core.chunked_seq_QMARK_(seq__11050_12083__$1)){
var c__5525__auto___12084 = cljs.core.chunk_first(seq__11050_12083__$1);
var G__12085 = cljs.core.chunk_rest(seq__11050_12083__$1);
var G__12086 = c__5525__auto___12084;
var G__12087 = cljs.core.count(c__5525__auto___12084);
var G__12088 = (0);
seq__11050_12032 = G__12085;
chunk__11052_12033 = G__12086;
count__11053_12034 = G__12087;
i__11054_12035 = G__12088;
continue;
} else {
var child_struct_12089 = cljs.core.first(seq__11050_12083__$1);
if((!((child_struct_12089 == null)))){
if(typeof child_struct_12089 === 'string'){
var text_12090 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_12090),child_struct_12089].join(''));
} else {
var children_12091 = shadow.dom.svg_node(child_struct_12089);
if(cljs.core.seq_QMARK_(children_12091)){
var seq__11131_12092 = cljs.core.seq(children_12091);
var chunk__11133_12093 = null;
var count__11134_12094 = (0);
var i__11135_12095 = (0);
while(true){
if((i__11135_12095 < count__11134_12094)){
var child_12096 = chunk__11133_12093.cljs$core$IIndexed$_nth$arity$2(null, i__11135_12095);
if(cljs.core.truth_(child_12096)){
node.appendChild(child_12096);


var G__12097 = seq__11131_12092;
var G__12098 = chunk__11133_12093;
var G__12099 = count__11134_12094;
var G__12100 = (i__11135_12095 + (1));
seq__11131_12092 = G__12097;
chunk__11133_12093 = G__12098;
count__11134_12094 = G__12099;
i__11135_12095 = G__12100;
continue;
} else {
var G__12101 = seq__11131_12092;
var G__12102 = chunk__11133_12093;
var G__12103 = count__11134_12094;
var G__12104 = (i__11135_12095 + (1));
seq__11131_12092 = G__12101;
chunk__11133_12093 = G__12102;
count__11134_12094 = G__12103;
i__11135_12095 = G__12104;
continue;
}
} else {
var temp__5804__auto___12105__$1 = cljs.core.seq(seq__11131_12092);
if(temp__5804__auto___12105__$1){
var seq__11131_12106__$1 = temp__5804__auto___12105__$1;
if(cljs.core.chunked_seq_QMARK_(seq__11131_12106__$1)){
var c__5525__auto___12108 = cljs.core.chunk_first(seq__11131_12106__$1);
var G__12109 = cljs.core.chunk_rest(seq__11131_12106__$1);
var G__12110 = c__5525__auto___12108;
var G__12111 = cljs.core.count(c__5525__auto___12108);
var G__12112 = (0);
seq__11131_12092 = G__12109;
chunk__11133_12093 = G__12110;
count__11134_12094 = G__12111;
i__11135_12095 = G__12112;
continue;
} else {
var child_12113 = cljs.core.first(seq__11131_12106__$1);
if(cljs.core.truth_(child_12113)){
node.appendChild(child_12113);


var G__12114 = cljs.core.next(seq__11131_12106__$1);
var G__12115 = null;
var G__12116 = (0);
var G__12117 = (0);
seq__11131_12092 = G__12114;
chunk__11133_12093 = G__12115;
count__11134_12094 = G__12116;
i__11135_12095 = G__12117;
continue;
} else {
var G__12118 = cljs.core.next(seq__11131_12106__$1);
var G__12119 = null;
var G__12120 = (0);
var G__12121 = (0);
seq__11131_12092 = G__12118;
chunk__11133_12093 = G__12119;
count__11134_12094 = G__12120;
i__11135_12095 = G__12121;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_12091);
}
}


var G__12122 = cljs.core.next(seq__11050_12083__$1);
var G__12123 = null;
var G__12124 = (0);
var G__12125 = (0);
seq__11050_12032 = G__12122;
chunk__11052_12033 = G__12123;
count__11053_12034 = G__12124;
i__11054_12035 = G__12125;
continue;
} else {
var G__12126 = cljs.core.next(seq__11050_12083__$1);
var G__12127 = null;
var G__12128 = (0);
var G__12129 = (0);
seq__11050_12032 = G__12126;
chunk__11052_12033 = G__12127;
count__11053_12034 = G__12128;
i__11054_12035 = G__12129;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___12131 = arguments.length;
var i__5727__auto___12132 = (0);
while(true){
if((i__5727__auto___12132 < len__5726__auto___12131)){
args__5732__auto__.push((arguments[i__5727__auto___12132]));

var G__12133 = (i__5727__auto___12132 + (1));
i__5727__auto___12132 = G__12133;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq11146){
var G__11149 = cljs.core.first(seq11146);
var seq11146__$1 = cljs.core.next(seq11146);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__11149,seq11146__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
