// 多益題庫：Part 1 照片描述。照片是真實照片（CC0，見 photos.ts），句子全部原創。第一個選項是正確答案。
import type { Unit } from '../core/types';
import { drillUnit, photoQ } from './dsl';

export const DRILL_P1: Unit[] = [
  drillUnit(
    'en.drill.p1',
    '📷',
    'Part 1：照片描述（真實照片）',
    '13 題・看照片、聽四個句子',
    [
      photoQ('laptop-bench', ['A woman is typing on a laptop.', 'A woman is cleaning the windows.', 'A woman is putting a laptop into a bag.', 'A woman is standing by a brick wall.'], '一名女子正在用筆電打字。', 'type on a laptop＝用筆電打字。她坐在長椅上，不是站著（standing）；窗戶和磚牆都在照片裡，但沒有人在擦窗戶。'),
      photoQ('meeting-laptop', ['Some people are looking at a laptop.', 'Some people are carrying a laptop.', 'A woman is writing on a whiteboard.', 'The men are shaking hands.'], '幾個人正在看一台筆電。', 'look at＝看著。三個人都盯著同一台筆電，沒有人在搬（carry）；照片裡沒有白板，兩名男子也沒有握手。'),
      photoQ('meeting-glass', ['A man is holding a glass.', 'A man is pouring water into a glass.', 'A woman is typing on a keyboard.', 'Some papers are being put into a drawer.'], '一名男子拿著一個杯子。', 'hold＝拿著。他手上拿著水杯，但沒有在倒水（pour）；桌上的文件也沒有人在收。'),
      photoQ('hardhats', ['The workers are wearing hard hats.', 'The workers are taking off their helmets.', 'One of the workers is climbing a ladder.', 'A truck is being washed.'], '工人們戴著安全帽。', 'wear＝穿戴著（狀態）；take off＝脫下（動作）。兩人都戴著安全帽，沒有人在脫；後面的工程車也沒有人在洗。'),
      photoQ('kitchen', ['Some lamps are hanging from the ceiling.', 'A cook is opening an oven door.', 'Some customers are sitting at a table.', 'Some dishes are being washed in a sink.'], '幾盞燈從天花板垂吊下來。', 'hang from the ceiling＝從天花板垂吊下來，描述物品的狀態常用 be hanging。照片裡沒有客人，也看不到有人在開烤箱或洗碗。'),
      photoQ('painter', ['A man is holding a paint roller.', 'A man is climbing a ladder.', 'A man is hanging wallpaper.', 'A man is taking off his overalls.'], '一名男子拿著油漆滾筒。', 'paint roller＝油漆滾筒。他拿著滾筒面對牆壁；照片裡沒有梯子，他也沒有在貼壁紙或脫工作服。'),
      photoQ('red-bench', ['A woman is sitting on a bench.', 'A woman is painting a bench.', 'A woman is planting some trees.', 'A woman is jogging in a park.'], '一名女子坐在長椅上。', 'sit on a bench＝坐在長椅上。長椅是紅色的，但不是她正在漆；旁邊的樹也不是她在種。'),
      photoQ('cyclist', ['A man is riding a bicycle.', 'A man is repairing a bicycle.', 'A man is parking his car.', 'A man is crossing the street on foot.'], '一名男子正在騎腳踏車。', 'ride a bicycle＝騎腳踏車。on foot＝走路，他是騎車經過；旁邊的車子也不是他在停。'),
      photoQ('kayak', ['A woman is paddling a kayak.', 'A woman is swimming in a lake.', 'A woman is climbing a mountain.', 'A woman is pulling a boat onto the shore.'], '一名女子正在划獨木舟。', 'paddle＝划（槳）。她坐在獨木舟上划槳，沒有在游泳；山在遠方，不是她在爬。'),
      photoQ('walkway', ['One of the men is pulling a suitcase.', 'The men are taking off their backpacks.', 'One of the men is buying a ticket.', 'The men are sitting in a waiting area.'], '其中一名男子拉著行李箱。', 'pull a suitcase＝拉著行李箱。兩人都背著背包，沒有在脫（take off）；他們正在走路，不是坐在候機區。'),
      photoQ('latte', ['Someone is pouring milk into a cup.', 'Someone is washing a cup.', 'Someone is grinding coffee beans.', 'Someone is drinking from a mug.'], '有人正把牛奶倒進杯子裡。', 'pour A into B＝把 A 倒進 B。照片是咖啡師正在拉花，沒有在洗杯子或磨豆子。'),
      photoQ('watering', ['A woman is watering some plants.', 'A woman is picking some flowers.', 'A woman is mowing the lawn.', 'A woman is filling a bucket with water.'], '一名女子正在幫植物澆水。', 'water（動詞）＝澆水。她拿著澆水壺在菜園澆水；照片裡沒有水桶，她也沒有在摘花或割草。'),
      photoQ('bike-share', ['Some bicycles are lined up in a row.', 'Some people are riding bicycles.', 'A bicycle is being repaired.', 'Some bicycles are being loaded onto a truck.'], '幾輛腳踏車排成一排。', 'be lined up＝排成一排（狀態）。照片裡沒有人，所以「有人在騎」「正在被修理」「正在被搬上卡車」都不對。'),
    ],
    7,
  ),
];
