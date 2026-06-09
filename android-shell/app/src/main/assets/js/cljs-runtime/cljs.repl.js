goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__17071){
var map__17073 = p__17071;
var map__17073__$1 = cljs.core.__destructure_map(map__17073);
var m = map__17073__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17073__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17073__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return [(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__17074_17488 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__17075_17489 = null;
var count__17076_17490 = (0);
var i__17077_17491 = (0);
while(true){
if((i__17077_17491 < count__17076_17490)){
var f_17492 = chunk__17075_17489.cljs$core$IIndexed$_nth$arity$2(null, i__17077_17491);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_17492], 0));


var G__17493 = seq__17074_17488;
var G__17494 = chunk__17075_17489;
var G__17495 = count__17076_17490;
var G__17496 = (i__17077_17491 + (1));
seq__17074_17488 = G__17493;
chunk__17075_17489 = G__17494;
count__17076_17490 = G__17495;
i__17077_17491 = G__17496;
continue;
} else {
var temp__5804__auto___17497 = cljs.core.seq(seq__17074_17488);
if(temp__5804__auto___17497){
var seq__17074_17498__$1 = temp__5804__auto___17497;
if(cljs.core.chunked_seq_QMARK_(seq__17074_17498__$1)){
var c__5525__auto___17499 = cljs.core.chunk_first(seq__17074_17498__$1);
var G__17500 = cljs.core.chunk_rest(seq__17074_17498__$1);
var G__17501 = c__5525__auto___17499;
var G__17502 = cljs.core.count(c__5525__auto___17499);
var G__17503 = (0);
seq__17074_17488 = G__17500;
chunk__17075_17489 = G__17501;
count__17076_17490 = G__17502;
i__17077_17491 = G__17503;
continue;
} else {
var f_17504 = cljs.core.first(seq__17074_17498__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_17504], 0));


var G__17505 = cljs.core.next(seq__17074_17498__$1);
var G__17506 = null;
var G__17507 = (0);
var G__17508 = (0);
seq__17074_17488 = G__17505;
chunk__17075_17489 = G__17506;
count__17076_17490 = G__17507;
i__17077_17491 = G__17508;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_17509 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_17509], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_17509)))?cljs.core.second(arglists_17509):arglists_17509)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__17084_17515 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__17085_17516 = null;
var count__17086_17517 = (0);
var i__17087_17518 = (0);
while(true){
if((i__17087_17518 < count__17086_17517)){
var vec__17155_17519 = chunk__17085_17516.cljs$core$IIndexed$_nth$arity$2(null, i__17087_17518);
var name_17520 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17155_17519,(0),null);
var map__17158_17521 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17155_17519,(1),null);
var map__17158_17522__$1 = cljs.core.__destructure_map(map__17158_17521);
var doc_17523 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17158_17522__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_17524 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17158_17522__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_17520], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_17524], 0));

if(cljs.core.truth_(doc_17523)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_17523], 0));
} else {
}


var G__17525 = seq__17084_17515;
var G__17526 = chunk__17085_17516;
var G__17527 = count__17086_17517;
var G__17528 = (i__17087_17518 + (1));
seq__17084_17515 = G__17525;
chunk__17085_17516 = G__17526;
count__17086_17517 = G__17527;
i__17087_17518 = G__17528;
continue;
} else {
var temp__5804__auto___17529 = cljs.core.seq(seq__17084_17515);
if(temp__5804__auto___17529){
var seq__17084_17530__$1 = temp__5804__auto___17529;
if(cljs.core.chunked_seq_QMARK_(seq__17084_17530__$1)){
var c__5525__auto___17531 = cljs.core.chunk_first(seq__17084_17530__$1);
var G__17532 = cljs.core.chunk_rest(seq__17084_17530__$1);
var G__17533 = c__5525__auto___17531;
var G__17534 = cljs.core.count(c__5525__auto___17531);
var G__17535 = (0);
seq__17084_17515 = G__17532;
chunk__17085_17516 = G__17533;
count__17086_17517 = G__17534;
i__17087_17518 = G__17535;
continue;
} else {
var vec__17202_17536 = cljs.core.first(seq__17084_17530__$1);
var name_17537 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17202_17536,(0),null);
var map__17205_17538 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17202_17536,(1),null);
var map__17205_17539__$1 = cljs.core.__destructure_map(map__17205_17538);
var doc_17540 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17205_17539__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_17541 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17205_17539__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_17537], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_17541], 0));

if(cljs.core.truth_(doc_17540)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_17540], 0));
} else {
}


var G__17543 = cljs.core.next(seq__17084_17530__$1);
var G__17544 = null;
var G__17545 = (0);
var G__17546 = (0);
seq__17084_17515 = G__17543;
chunk__17085_17516 = G__17544;
count__17086_17517 = G__17545;
i__17087_17518 = G__17546;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5804__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5804__auto__)){
var fnspec = temp__5804__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__17226 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__17227 = null;
var count__17228 = (0);
var i__17229 = (0);
while(true){
if((i__17229 < count__17228)){
var role = chunk__17227.cljs$core$IIndexed$_nth$arity$2(null, i__17229);
var temp__5804__auto___17547__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___17547__$1)){
var spec_17548 = temp__5804__auto___17547__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_17548)], 0));
} else {
}


var G__17549 = seq__17226;
var G__17550 = chunk__17227;
var G__17551 = count__17228;
var G__17552 = (i__17229 + (1));
seq__17226 = G__17549;
chunk__17227 = G__17550;
count__17228 = G__17551;
i__17229 = G__17552;
continue;
} else {
var temp__5804__auto____$1 = cljs.core.seq(seq__17226);
if(temp__5804__auto____$1){
var seq__17226__$1 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__17226__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__17226__$1);
var G__17553 = cljs.core.chunk_rest(seq__17226__$1);
var G__17554 = c__5525__auto__;
var G__17555 = cljs.core.count(c__5525__auto__);
var G__17556 = (0);
seq__17226 = G__17553;
chunk__17227 = G__17554;
count__17228 = G__17555;
i__17229 = G__17556;
continue;
} else {
var role = cljs.core.first(seq__17226__$1);
var temp__5804__auto___17557__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___17557__$2)){
var spec_17558 = temp__5804__auto___17557__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_17558)], 0));
} else {
}


var G__17559 = cljs.core.next(seq__17226__$1);
var G__17560 = null;
var G__17561 = (0);
var G__17562 = (0);
seq__17226 = G__17559;
chunk__17227 = G__17560;
count__17228 = G__17561;
i__17229 = G__17562;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__17314 = datafied_throwable;
var map__17314__$1 = cljs.core.__destructure_map(map__17314);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17314__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17314__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__17314__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__17316 = cljs.core.last(via);
var map__17316__$1 = cljs.core.__destructure_map(map__17316);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17316__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17316__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17316__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__17318 = data;
var map__17318__$1 = cljs.core.__destructure_map(map__17318);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17318__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17318__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17318__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__17319 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__17319__$1 = cljs.core.__destructure_map(map__17319);
var top_data = map__17319__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17319__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__17337 = phase;
var G__17337__$1 = (((G__17337 instanceof cljs.core.Keyword))?G__17337.fqn:null);
switch (G__17337__$1) {
case "read-source":
var map__17342 = data;
var map__17342__$1 = cljs.core.__destructure_map(map__17342);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17342__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17342__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__17343 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__17343__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17343,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__17343);
var G__17343__$2 = (cljs.core.truth_((function (){var fexpr__17344 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__17344.cljs$core$IFn$_invoke$arity$1 ? fexpr__17344.cljs$core$IFn$_invoke$arity$1(source) : fexpr__17344.call(null, source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__17343__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__17343__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17343__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__17343__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__17349 = top_data;
var G__17349__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17349,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__17349);
var G__17349__$2 = (cljs.core.truth_((function (){var fexpr__17355 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__17355.cljs$core$IFn$_invoke$arity$1 ? fexpr__17355.cljs$core$IFn$_invoke$arity$1(source) : fexpr__17355.call(null, source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__17349__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__17349__$1);
var G__17349__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17349__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__17349__$2);
var G__17349__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17349__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__17349__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17349__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__17349__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__17362 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17362,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17362,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17362,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17362,(3),null);
var G__17369 = top_data;
var G__17369__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17369,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__17369);
var G__17369__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17369__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__17369__$1);
var G__17369__$3 = (cljs.core.truth_((function (){var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17369__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__17369__$2);
var G__17369__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17369__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__17369__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17369__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__17369__$4;
}

break;
case "execution":
var vec__17397 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17397,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17397,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17397,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17397,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__17312_SHARP_){
var or__5002__auto__ = (p1__17312_SHARP_ == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
var fexpr__17419 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__17419.cljs$core$IFn$_invoke$arity$1 ? fexpr__17419.cljs$core$IFn$_invoke$arity$1(p1__17312_SHARP_) : fexpr__17419.call(null, p1__17312_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return line;
}
})();
var G__17422 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__17422__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17422,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__17422);
var G__17422__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17422__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__17422__$1);
var G__17422__$3 = (cljs.core.truth_((function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17422__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__17422__$2);
var G__17422__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17422__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__17422__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17422__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__17422__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__17337__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__17438){
var map__17439 = p__17438;
var map__17439__$1 = cljs.core.__destructure_map(map__17439);
var triage_data = map__17439__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17439__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17439__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17439__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17439__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17439__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17439__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17439__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17439__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = source;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = line;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5002__auto__ = class$;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__17442 = phase;
var G__17442__$1 = (((G__17442 instanceof cljs.core.Keyword))?G__17442.fqn:null);
switch (G__17442__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null, "Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__17446 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__17447 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__17448 = loc;
var G__17449 = (cljs.core.truth_(spec)?(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__17450_17575 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__17451_17576 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__17452_17577 = true;
var _STAR_print_fn_STAR__temp_val__17453_17578 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__17452_17577);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__17453_17578);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__17433_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__17433_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__17451_17576);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__17450_17575);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null, "%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__17446,G__17447,G__17448,G__17449) : format.call(null, G__17446,G__17447,G__17448,G__17449));

break;
case "macroexpansion":
var G__17457 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__17458 = cause_type;
var G__17459 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__17460 = loc;
var G__17461 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__17457,G__17458,G__17459,G__17460,G__17461) : format.call(null, G__17457,G__17458,G__17459,G__17460,G__17461));

break;
case "compile-syntax-check":
var G__17462 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__17463 = cause_type;
var G__17464 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__17465 = loc;
var G__17466 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__17462,G__17463,G__17464,G__17465,G__17466) : format.call(null, G__17462,G__17463,G__17464,G__17465,G__17466));

break;
case "compilation":
var G__17467 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__17468 = cause_type;
var G__17469 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__17470 = loc;
var G__17471 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__17467,G__17468,G__17469,G__17470,G__17471) : format.call(null, G__17467,G__17468,G__17469,G__17470,G__17471));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null, "Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null, "Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__17473 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__17474 = symbol;
var G__17475 = loc;
var G__17476 = (function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__17477_17579 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__17478_17580 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__17479_17581 = true;
var _STAR_print_fn_STAR__temp_val__17480_17582 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__17479_17581);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__17480_17582);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__17434_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__17434_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__17478_17580);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__17477_17579);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__17473,G__17474,G__17475,G__17476) : format.call(null, G__17473,G__17474,G__17475,G__17476));
} else {
var G__17483 = "Execution error%s at %s(%s).\n%s\n";
var G__17484 = cause_type;
var G__17485 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__17486 = loc;
var G__17487 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__17483,G__17484,G__17485,G__17486,G__17487) : format.call(null, G__17483,G__17484,G__17485,G__17486,G__17487));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__17442__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
