
import { Item, ItemActions, ItemTitle } from "@/components/ui/item";
import { Checkbox } from "@/components/ui/checkbox";
import { Fragment } from "react/jsx-runtime";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { TTodoList } from "@/model/to-do-item.model";

type Props = {
    data:TTodoList
}

const ListCard=({data}:Props) => {
    return (
        <Card className="p-0">
            <CardContent className="h-64 p-0">
            <ScrollArea className="h-64">
                {
                data.map((item)=> (
                <Fragment key={item.id}>
                    <Item className="h-16">
                        <ItemActions>
                            <Checkbox className="size-7 rounded-full" value={Number(item.isDone)}>
                            </Checkbox>
                        </ItemActions>
                        <ItemTitle className="text-lg">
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
                    {data.length} items left
                </p>
            </CardFooter>
        </Card>
    )
};

export default ListCard;