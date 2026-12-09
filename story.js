// Nodes reference stable IDs so a save does not depend on array order.
const line=(who,text,scene,next,pose='calm',extra={})=>({who,text,scene,next,pose,...extra});
export const story={
 start:line('Narrator','Kuala Lumpur, 11:42 p.m. The rain had thinned to a mist. Under the LRT tracks, the last mamak stall on the block was still stacking its plastic chairs.','street','late'),
 late:line('Mary','I got you a teh ais. Then you were late, so I drank it.','street','receipt','smile'),
 receipt:line('Vail','You sent me a photo of my drink getting smaller every five minutes.','street','science','smile'),
 science:line('Mary','So you did see my texts. Interesting.','street','bag','smile'),
 bag:line('Vail','I was at the print shop. Your model drawings are in my bag. I put them in a plastic sleeve this time.','street','bridge'),
 bridge:line('Mary','Eh, thanks. My bridge can survive one bad load test. It cannot survive KL rain.','street','train','smile'),
 train:line('Narrator','A train rattled overhead. Mary held her palm out past the awning, waiting for a drop. None fell. The puddle at her feet kept rippling anyway.','street','home'),
 home:line('Mary','Do you ever take the long way home on purpose?','street','why'),
 why:line('Vail','Depends who’s walking with me.','street','window','smile'),
 window:line('Narrator','They stopped outside a shuttered photo shop. In the glass, Mary’s reflection lowered its hand a second before Mary did.','glass','check','alert'),
 check:line('Mary','Vail. Don’t turn around yet. In the window… am I smiling?','glass',null,'alert',{choices:[
   {label:'Stand beside Mary. Tell her what you see.',next:'trust',gain:{trust:2,resistance:1},flag:'trust'},
   {label:'Count the delay in the reflection.',next:'signal',gain:{intelligence:2},flag:'pattern'},
   {label:'Pull her back from the glass.',next:'nerve',gain:{courage:2},flag:'bold'}
 ]}),
 trust:line('Vail','No. But I’m right here. Can you hear me over whatever that is?','glass','tap','alert'),
 signal:line('Vail','Three beats. It moves three beats before you do. Hang on—it’s trying to show you something.','glass','tap','alert'),
 nerve:line('Vail','Back up. Now. I don’t think that’s your hand against the glass.','glass','tap','alert'),
 tap:line('Mary','It’s tapping my old flat number. We haven’t lived there since I was six.','glass','rift','alert'),
 rift:line('Narrator','A crack opened from the inside. Mary caught the edge of the shutter, shoes slipping on the wet tiles. Vail grabbed her wrist. For a moment, something on the other side grabbed his.','rift','letgo','alert',{impact:true}),
 letgo:line('Mary','If it pulls me in, count to three before you follow. One of us needs to see which way the door opens.','rift','jump','alert'),
 jump:line('Vail','One.','rift','arrival','alert',{solo:true}),
 arrival:line('Narrator','He jumped before two. The city folded until its light fit through the eye of a needle. He landed on wet platform tiles under a sky full of train windows.','void','search','alert',{solo:true,impact:true}),
 search:line('Vail','Mary?','void','distance','alert',{solo:true}),
 distance:line('Mary','Here. Other side of the track. Don’t step where the yellow line should be. I threw a coin over and it’s still falling.','void','fork','alert'),
 fork:line('Narrator','A public-address speaker clicked on. Beneath the static, someone was breathing in time with Vail.','void',null,'calm',{choices:[
   {label:'Listen for the repeating tone. Train Intelligence.',next:'listen',gain:{intelligence:1},flag:'trained'},
   {label:'Steady your breathing. Train Void Resistance.',next:'breathe',gain:{resistance:2},flag:'trained'},
   {label:'Ask Mary to tap the rhythm back. [Trust]',next:'secret',need:'trust',gain:{resistance:2},flag:'echo'}
 ]}),
 listen:line('Vail','Low, high, low. There’s a gap after the high note. I can use that.','void','warning','calm',{solo:true}),
 breathe:line('Vail','Slow breath in. Keep the floor under my feet. Slow breath out.','void','warning','calm',{solo:true}),
 secret:line('Mary','It stopped. I think it recognised the knock. Put on this ring, Vail. I’ll explain when we get out.','void','warning','calm'),
 warning:line('System','WARNING / PLATFORM OCCUPIED\nSignal spike detected. Guard when the Warden charges. Pulse can disrupt its signal.','void','entity','alert',{solo:true,impact:true}),
 entity:line('The Warden','Passenger Vail. One adult ticket. One return. Issued eighteen years ago.','void','battle','alert',{solo:true,boss:true}),
 aftermath:line('Vail','Mary, it’s down. I can see a way across.','void','answer','alert',{solo:true}),
 answer:line('Mary','Stay there. Look at the name on the ticket before you come any closer.','void','ticket','alert'),
 ticket:line('Narrator','The platform printer fed out a ticket stamped tomorrow. Under PASSENGER: MARY. Under POINT OF ORIGIN: THE VOID.','void','last','alert'),
 last:line('Mary','Vail… I’ve been trying to tell you. This isn’t the first time you came to get me.','void','end','alert')
};
export const locations={street:'01 / JALAN SULTAN',glass:'02 / KEDAI FOTO',rift:'03 / BREACH',void:'04 / PLATFORM ∅'};
