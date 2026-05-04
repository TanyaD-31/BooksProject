import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
  Home: undefined;
  BookList: { query: string };
  BookDetail: {
    bookKey: string;
    authorNames?: string[];
    authorKeys?: string[];
    firstPublishYear?: number;
    editionCount?: number;
    pageCount?: number;
  };
  AuthorDetail: { authorKey: string };
};

export type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;
export type BookListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'BookList'
>;
export type BookListScreenRouteProp = RouteProp<RootStackParamList, 'BookList'>;
export type BookDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  'BookDetail'
>;
export type AuthorDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  'AuthorDetail'
>;
