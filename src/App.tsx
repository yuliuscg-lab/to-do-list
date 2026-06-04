import Header from "./components/header/header";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ScrollArea } from "./components/ui/scroll-area";
import ToDoListData from "./data/to-do-list-data";
import { Item, ItemActions, ItemTitle } from "./components/ui/item";
import { Checkbox } from "./components/ui/checkbox";
import { Fragment } from "react/jsx-runtime";
import { Separator } from "./components/ui/separator";


export function App () {
  return (
    <main>
      <Header/>
      <div className="relative -top-8 z-30 container mx-auto max-w-135.25 ">
        <Card className="p-0">
          <CardContent className="h-64 p-0">
            <ScrollArea className="h-64">
              {
                ToDoListData.map((item)=> (
                  <Fragment key={item.id}>
                    <Item >
                      <ItemActions>
                        <Checkbox value={Number(item.isDone)}>
                        </Checkbox>
                      </ItemActions>
                      <ItemTitle>
                        {item.title}
                      </ItemTitle>
                    </Item>
                    <Separator/>
                  </Fragment>
                ))
              }
            </ScrollArea>
          </CardContent>
          <CardFooter className="border border-t-gray-200 py-4">
            <p>
              {ToDoListData.length} items left
            </p>
          </CardFooter>
        </Card>
      </div>
    </main>
  )
};